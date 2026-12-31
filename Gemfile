source "https://rubygems.org"

# The site is built by .github/workflows/{build,deploy}.yml with
# `bundle exec jekyll build` and rsynced to our own web frontends — GitHub
# Pages never builds it. The `github-pages` gem used to be required here
# anyway, which pinned the toolchain to Jekyll 3.10 and Ruby Sass 3.x (end of
# life since 2019) and pulled in ~30 gems the site does not use. Modern CSS
# such as clamp(), min()/max() and @supports could not be compiled.
#
# Plain Jekyll 4 instead, with dart-sass.
gem "jekyll", "~> 4.4"

group :jekyll_plugins do
  gem "jekyll-feed", "~> 0.17"
  gem "jekyll-include-cache", "~> 0.2"
  gem "jekyll-paginate-v2", "~> 3.0"
  gem "jekyll-remote-theme", "~> 0.4"
  gem "jekyll-sitemap", "~> 1.4"
end

# dart-sass; jekyll-sass-converter 3.x drops the EOL Ruby Sass.
gem "jekyll-sass-converter", "~> 3.0"

# kramdown v2 ships without the GFM parser.
gem "kramdown-parser-gfm", "~> 1.1"

gem "webrick", "~> 1.8"

# Gems that stopped shipping with Ruby. Ruby 3.4 dropped bigdecimal, csv and
# base64 from the default set, and logger and ostruct follow in 3.5. Liquid
# requires bigdecimal, so without this the build dies on Ruby 3.4 with
# "cannot load such file -- bigdecimal". On 3.3 it only warns, which is easy
# to miss in build output.
gem "bigdecimal", "~> 3.1"
gem "base64", "~> 0.2"
gem "csv", "~> 3.3"
gem "logger", "~> 1.6"
gem "ostruct", "~> 0.6"

# Windows and JRuby lack bundled zoneinfo.
platforms :mingw, :x64_mingw, :mswin, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end

gem "wdm", "~> 0.2.0", :install_if => Gem.win_platform?
