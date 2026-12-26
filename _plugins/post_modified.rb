# frozen_string_literal: true

# Sets `last_modified_at` on posts from git history.
#
# The point is traceability: a reader should see when we last changed what a
# post *says*. So a commit only counts when the body below the front matter
# actually changed. Without that rule the next metadata sweep would stamp
# every post with that day's date and the field would mean nothing: the
# commit that introduced this plugin touched 136 posts to add `description`,
# and not one word of any post changed.
#
# Two git calls, whatever the size of the history:
#   1. `git log --raw` gives the blob of each post at each commit.
#   2. `git cat-file --batch` reads those blobs in one pass.
# Then per post we walk newest to oldest and take the first commit whose body
# differs from the one before it.
#
# If git is missing, the checkout is shallow, or anything else goes wrong, no
# date is set at all. A wrong date is worse than none, and CI checks out
# shallow unless `fetch-depth: 0` is set.

require "open3"
require "digest"
require "time"

module FFMUC
  module PostModified
    FRONT_MATTER = /\A---\s*\n.*?\n---\s*\n/m

    class << self
      def body_hash(content)
        body = content.sub(FRONT_MATTER, "")
        Digest::SHA256.hexdigest(body.strip)
      end

      def git(*args, dir:)
        out, err, status = Open3.capture3("git", *args, chdir: dir)
        return nil unless status.success?

        out
      rescue Errno::ENOENT
        nil
      end

      # Commits that changed many posts without changing what any of them
      # says: an accessibility sweep, a licence header, a rename. They are
      # real changes to the file and a plain mtime would surface all of them,
      # which is how this field turns into noise and stops being read.
      #
      # Two ways to mark one, both opt-in:
      #   * put [skip-modified] in the commit message
      #   * list the commit in .git-blame-ignore-revs, the file git already
      #     uses for the same idea in `git blame`
      SKIP_MARKER = "[skip-modified]"

      def ignored_commits(dir)
        ignored = {}

        marked = git("log", "--no-merges", "--format=%H", "--fixed-strings",
                     "--grep=#{SKIP_MARKER}", "--", "_posts/", dir: dir)
        marked.to_s.each_line { |l| ignored[l.strip] = true unless l.strip.empty? }

        revs = File.join(dir, ".git-blame-ignore-revs")
        if File.file?(revs)
          File.foreach(revs) do |line|
            line = line.sub(/#.*/, "").strip
            next unless line =~ /\A[0-9a-f]{7,40}\z/i

            full = git("rev-parse", line, dir: dir)
            ignored[full.strip] = true if full
          end
        end

        ignored
      end

      # => { "_posts/x.md" => [[commit_time, blob_sha], ...] }, newest first
      def history(dir)
        # --no-abbrev: without it the blob ids come back shortened while
        # `cat-file --batch` answers with full ones, so no lookup matches.
        raw = git("log", "--no-merges", "--format=C|%H|%cI", "--raw", "--no-abbrev",
                  "--no-renames", "--", "_posts/", dir: dir)
        return nil if raw.nil?

        skip = ignored_commits(dir)
        per_file = Hash.new { |h, k| h[k] = [] }
        time = nil
        skipping = false

        raw.each_line do |line|
          line = line.chomp
          if line.start_with?("C|")
            _, sha, iso = line.split("|", 3)
            time = iso
            skipping = skip.key?(sha)
            next
          end
          next if skipping
          next unless line.start_with?(":")

          # :100644 100644 <old> <new> <status>\t<path>
          meta, path = line.split("\t", 2)
          next if path.nil?

          fields = meta.split(/\s+/)
          blob = fields[3]
          next if blob.nil? || blob =~ /\A0+\z/ # deleted

          per_file[path] << [time, blob]
        end

        per_file
      end

      # => { blob_sha => body_hash }
      def body_hashes(blobs, dir)
        return {} if blobs.empty?

        result = {}
        Open3.popen2("git", "cat-file", "--batch", chdir: dir) do |stdin, stdout, _t|
          writer = Thread.new do
            blobs.each { |b| stdin.puts(b) }
            stdin.close
          end

          blobs.size.times do
            header = stdout.readline
            _sha, type, size = header.split(/\s+/)
            break if size.nil?

            data = stdout.read(size.to_i)
            stdout.read(1) # trailing newline
            next unless type == "blob"

            result[_sha] = body_hash(data.force_encoding("UTF-8"))
          end

          writer.join
        end
        result
      rescue EOFError, Errno::EPIPE
        result
      end

      def compute(dir)
        return nil unless File.directory?(File.join(dir, ".git"))

        shallow = git("rev-parse", "--is-shallow-repository", dir: dir)
        if shallow.nil? || shallow.strip == "true"
          Jekyll.logger.warn "PostModified:",
                             "shallow checkout, no modification dates. Set fetch-depth: 0."
          return nil
        end

        per_file = history(dir)
        return nil if per_file.nil?

        hashes = body_hashes(per_file.values.flatten(1).map(&:last).uniq, dir)

        per_file.each_with_object({}) do |(path, entries), out|
          # entries are newest first; find the newest one whose body differs
          # from its predecessor. The oldest entry is the post being written.
          entries.each_cons(2) do |(time, blob), (_older_time, older_blob)|
            next if hashes[blob].nil? || hashes[older_blob].nil?
            next if hashes[blob] == hashes[older_blob]

            out[path] = time
            break
          end
        end
      end
    end
  end
end

Jekyll::Hooks.register :site, :post_read do |site|
  dates = FFMUC::PostModified.compute(site.source)
  next if dates.nil?

  changed = 0
  site.posts.docs.each do |doc|
    next if doc.data["last_modified_at"] # an explicit value in the post wins

    rel = doc.relative_path.sub(%r{\A/}, "")
    iso = dates[rel]
    next if iso.nil?

    modified = Time.iso8601(iso)
    # Only later than publication. Same-day fixes are part of publishing.
    next unless modified.to_date > doc.date.to_date

    doc.data["last_modified_at"] = modified
    changed += 1
  end

  Jekyll.logger.info "PostModified:", "#{changed} posts carry a modification date"
end
