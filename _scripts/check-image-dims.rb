# Keep static image dimensions honest.
#
# Content images carry explicit width/height attributes so the browser can
# reserve their box before the bytes arrive (no layout shift, no flash).
# Those numbers are static markup, so they can drift when an image file is
# swapped underneath them. The contract this enforces: every content image
# with a local target carries both attributes, and the reserved aspect ratio
# matches the file's within 1% (exact dimensions would forbid legitimate
# fixed-size thumbnails; the ratio is what prevents shift). Slides keep the
# real URL in data-src, so that wins over the placeholder src; percent-encoded
# paths are decoded. Run it to check, or with --fix to rewrite the attributes:
#
#   ruby _scripts/check-image-dims.rb          # check
#   ruby _scripts/check-image-dims.rb --fix    # repair
#
# Reads only file headers, stdlib only, no image libraries.

EXCLUDE_DIRS = %w[_site node_modules dist .git .jekyll-cache img img-slide assets vendor].freeze
SKIP_SRC = /\A(?:https?:)?\/\// # remote URLs: dimensions unknowable offline
LIQUID = /\{\{/

module ImageDims
  module_function

  def dims(path)
    case File.extname(path).downcase
    when ".png" then png_dims(path)
    when ".gif" then gif_dims(path)
    when ".jpg", ".jpeg" then jpeg_dims(path)
    when ".svg" then svg_dims(path)
    end
  end

  def png_dims(path)
    File.open(path, "rb") do |io|
      head = io.read(24)
      return nil unless head && head[12, 4] == "IHDR"

      [head[16, 4].unpack1("N"), head[20, 4].unpack1("N")]
    end
  end

  def gif_dims(path)
    File.open(path, "rb") do |io|
      head = io.read(10)
      return nil unless head && head[0, 3] == "GIF"

      [head[6, 2].unpack1("v"), head[8, 2].unpack1("v")]
    end
  end

  # Walk JPEG segments until the first frame header (SOFn).
  def jpeg_dims(path)
    File.open(path, "rb") do |io|
      io.read(2) # SOI
      loop do
        byte = io.getbyte
        return nil if byte.nil?
        next unless byte == 0xFF

        marker = io.getbyte
        return nil if marker.nil?
        next if marker == 0xFF
        # Standalone markers carry no length/payload.
        next if marker == 0x01 || (0xD0..0xD9).cover?(marker)
        if (0xC0..0xCF).cover?(marker) && ![0xC4, 0xC8, 0xCC].include?(marker)
          io.read(3) # segment length + sample precision
          height = io.read(2).unpack1("n")
          width = io.read(2).unpack1("n")
          return [width, height]
        end
        length = io.read(2).unpack1("n")
        io.seek(length - 2, IO::SEEK_CUR)
      end
    end
  end

  def svg_dims(path)
    head = File.read(path, 8192) || ""
    m = head.match(/viewBox\s*=\s*"[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)"/)
    return [m[1].to_f.round, m[2].to_f.round] if m

    w = head.match(/\bwidth\s*=\s*"([\d.]+)"/)
    h = head.match(/\bheight\s*=\s*"([\d.]+)"/)
    [w[1].to_f.round, h[1].to_f.round] if w && h
  end

  # Quote-aware <img ...> tags, including ones spanning lines.
  def img_tags(text)
    tags = []
    pos = 0
    while (lt = text.index("<", pos))
      unless text[lt + 1, 3] == "img"
        pos = lt + 1
        next
      end
      unless (boundary = text[lt + 4]) && /[\s\/>]/.match?(boundary)
        pos = lt + 1
        next
      end

      tag_start = lt
      j = 4
      quote = nil
      close = nil
      while j < text.size
        c = text[lt + j]
        if quote
          quote = nil if c == quote
        elsif c == '"' || c == "'"
          quote = c
        elsif c == ">"
          close = lt + j
          break
        end
        j += 1
      end
      break if close.nil?

      tags << [tag_start, close]
      pos = close + 1
    end
    tags
  end

  def attr(tag, name)
    m = tag.match(/\b#{name}\s*=\s*"([^"]*)"/)
    m && m[1]
  end

  # Ensure the tag carries both dimensions with the given values, adding
  # whichever attribute is missing.
  def set_dims(tag, w, h)
    have_w = tag.match?(/\bwidth\s*=/)
    have_h = tag.match?(/\bheight\s*=/)
    tag = tag.sub(/\bwidth\s*=\s*"[^"]*"/, "width=\"#{w}\"") if have_w
    tag = tag.sub(/\bheight\s*=\s*"[^"]*"/, "height=\"#{h}\"") if have_h
    return tag if have_w && have_h

    additions = []
    additions << "width=\"#{w}\"" unless have_w
    additions << "height=\"#{h}\"" unless have_h
    "<img#{tag[4..-2].rstrip} #{additions.join(' ')}>"
  end
end

fix = ARGV.include?("--fix")
root = Dir.pwd
files = Dir.glob("**/*.{md,html}").reject do |f|
  f.split("/").any? { |part| EXCLUDE_DIRS.include?(part) }
end

violations = 0
fixed = 0

files.sort.each do |rel|
  path = File.join(root, rel)
  raw = File.read(path)
  # Comments hold dead markup (and broken references); blank them in place so
  # offsets stay aligned with the raw text while tags inside are ignored.
  text = raw.gsub(/<!--.*?-->/m) { |c| " " * c.length }
  edits = [] # [start, length, replacement]

  ImageDims.img_tags(text).each do |start, close|
    tag = text[start..close]
    line = text[0...start].count("\n") + 1
    # reveal.js slides keep the real URL in data-src; src is the placeholder
    src = ImageDims.attr(tag, "data-src") || ImageDims.attr(tag, "src")
    next if src.nil? || src.match?(SKIP_SRC) || src.match?(LIQUID)

    target = File.join(root, src.sub(%r{\A/}, "").gsub(/%([0-9A-Fa-f]{2})/) { $1.to_i(16).chr })
    unless File.file?(target)
      warn "#{rel}:#{line}: src=#{src} does not exist"
      violations += 1
      next
    end

    dims = ImageDims.dims(target)
    next if dims.nil? # unreadable format: nothing to enforce

    want_w, want_h = dims
    have_w = ImageDims.attr(tag, "width")
    have_h = ImageDims.attr(tag, "height")
    intrinsic_ratio = want_w.to_f / want_h

    if have_w && have_h && have_w.to_i.positive? && have_h.to_i.positive? &&
       ((have_w.to_f / have_h.to_f) / intrinsic_ratio - 1).abs <= 0.01
      next # reserved box has the file's shape: good enough to prevent shift
    end

    if have_w && have_h
      violations += 1
      warn "#{rel}:#{line}: #{src} reserves #{have_w}x#{have_h}, file is #{want_w}x#{want_h}"
      if fix
        if tag.match?(/class\s*=\s*"[^"]*img-fluid/)
          # Fluid: the attributes are only a ratio hint, so intrinsic wins.
          edits << [start, tag.size, ImageDims.set_dims(tag, want_w, want_h)]
        else
          # Fixed-size thumbnail: the width is the intended render size;
          # scale the height to keep the box honest.
          edits << [start, tag.size, ImageDims.set_dims(tag, have_w.to_i, (have_w.to_i * want_h / want_w.to_f).round)]
        end
        fixed += 1
      end
    elsif have_w || have_h
      violations += 1
      warn "#{rel}:#{line}: #{src} reserves only #{have_w || 'none'}x#{have_h || 'none'}, file is #{want_w}x#{want_h}"
      if fix
        wi = have_w && have_w.to_i
        hi = have_h && have_h.to_i
        w = wi || (hi * want_w / want_h.to_f).round
        h = hi || (wi * want_h / want_w.to_f).round
        edits << [start, tag.size, ImageDims.set_dims(tag, w, h)]
        fixed += 1
      end
    else
      violations += 1
      warn "#{rel}:#{line}: #{src} has no width/height (file is #{want_w}x#{want_h})"
      if fix
        edits << [start, tag.size, ImageDims.set_dims(tag, want_w, want_h)]
        fixed += 1
      end
    end
  end

  next if edits.empty?

  edits.sort_by { |s, _, _| -s }.each do |start, len, repl|
    raw = raw[0...start] + repl + raw[(start + len)..]
  end
  File.write(path, raw)
end

if fix
  puts "--- #{fixed} attribute(s) rewritten"
else
  puts violations.zero? ? "All image dimensions match their files." : "#{violations} violation(s)."
  exit(violations.zero? ? 0 : 1)
end
