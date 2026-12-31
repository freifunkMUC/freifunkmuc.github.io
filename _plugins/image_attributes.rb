# frozen_string_literal: true

# Adds loading/decoding and intrinsic width/height to every <img> in the
# rendered HTML.
#
# Why a hook and not the markup: 251 of the images on this site are written as
# markdown `![alt](src)`, which cannot carry attributes. Editing them all into
# raw <img> tags would churn every post and make them harder to write.
#
# What it does, per page:
#   * the first image is left eager; it is usually the one in view
#   * every later image gets loading="lazy" decoding="async"
#   * width and height come from the file on disk, so the browser can reserve
#     the right box and the page stops jumping as images arrive
#
# Dimensions are read straight from the file headers. Adding a gem (fastimage)
# for this would mean one more thing to keep current for four file formats
# whose headers have not changed in decades.
#
# Anything already carrying the attribute is left alone, and so is any remote
# or data: URL.
module FFMUC
  module ImageAttributes
    module_function

    def size(path)
      File.open(path, 'rb') do |f|
        head = f.read(32).to_s
        case head
        when /\A\x89PNG\r\n\x1a\n/n
          # IHDR width/height are two big-endian 32-bit ints at offset 16.
          head[16, 8].unpack('N2')
        when /\AGIF8[79]a/n
          head[6, 4].unpack('v2')
        when /\ARIFF.{4}WEBPVP8 /n
          f.seek(26); f.read(4).unpack('v2').map { |v| v & 0x3fff }
        when /\A\xff\xd8/n
          jpeg(f)
        end
      end
    rescue StandardError
      nil
    end

    # Walk the JPEG segments to the first start-of-frame marker, which carries
    # the real dimensions. The thumbnail in an EXIF block does not.
    def jpeg(f)
      f.seek(2)
      while (marker = f.read(2))
        break unless marker.getbyte(0) == 0xff

        code = marker.getbyte(1)
        length = f.read(2).to_s.unpack1('n').to_i
        # SOF0-SOF15, skipping the non-frame markers in that range.
        if code >= 0xc0 && code <= 0xcf && ![0xc4, 0xc8, 0xcc].include?(code)
          return f.read(5).to_s.unpack('Cn2')[1, 2].reverse
        end

        f.seek(length - 2, IO::SEEK_CUR)
      end
      nil
    end

    def svg_size(path)
      head = File.read(path, 2048)
      w = head[/\bwidth="(\d+(?:\.\d+)?)/, 1]
      h = head[/\bheight="(\d+(?:\.\d+)?)/, 1]
      return [w.to_f.round, h.to_f.round] if w && h

      vb = head[/viewBox="\s*[\d.-]+\s+[\d.-]+\s+([\d.]+)\s+([\d.]+)/, 1..2]
      vb && [Regexp.last_match(1).to_f.round, Regexp.last_match(2).to_f.round]
    rescue StandardError
      nil
    end
  end
end

Jekyll::Hooks.register %i[pages documents], :post_render do |item|
  next unless item.output_ext == '.html'
  next if item.output.nil?

  site_source = item.site.source
  seen = 0

  item.output = item.output.gsub(/<img\b[^>]*>/) do |tag|
    seen += 1
    next tag if tag.include?('data-no-lazy')

    src = tag[/\bsrc="([^"]+)"/, 1]
    next tag if src.nil?

    # Only the second image onward: the first is usually above the fold, and
    # lazy-loading it delays the largest contentful paint instead of helping.
    if seen > 1 && !tag.include?('loading=')
      tag = tag.sub(/\s*\/?>\z/, ' loading="lazy" decoding="async">')
    end

    # Only when BOTH are absent. Some older posts carry a bare height="400px";
    # adding a width beside it would make the browser stretch the image, and
    # adding a second height would be a duplicate attribute.
    has_dims = tag.match?(/\bwidth=/) || tag.match?(/\bheight=/)
    if !has_dims && !src.start_with?('http', 'data:', '//')
      rel = src.sub(%r{\A/}, '').sub(/[?#].*\z/, '')
      path = File.join(site_source, rel)
      if File.file?(path)
        dim = if File.extname(path).downcase == '.svg'
                FFMUC::ImageAttributes.svg_size(path)
              else
                FFMUC::ImageAttributes.size(path)
              end
        if dim && dim[0].to_i.positive? && dim[1].to_i.positive?
          tag = tag.sub(/\s*\/?>\z/, %( width="#{dim[0]}" height="#{dim[1]}">))
        end
      end
    end

    tag
  end
end
