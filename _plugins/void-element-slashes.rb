# Kramdown re-renders every HTML tag it parses, and void elements (img, br,
# hr, ...) always come out with a trailing slash: <br />. The Nu HTML checker
# reports that as "Trailing slash on void elements has no effect and
# interacts badly with unquoted attribute values", and kramdown has no
# option to turn it off — so strip the slashes back out of the rendered
# HTML after each page is laid out. (The sources write void elements in
# HTML5 style without the slash; this keeps the output in the same style.)
#
# The pattern is quote-aware, so a "/" inside a quoted attribute value
# (e.g. alt="a/>b") is never touched.

module Jekyll
  module VoidElementSlashes
    # HTML5 void elements.
    VOID_ELEMENT_RE = /
      <(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)
      ((?:"[^"]*"|'[^']*'|[^>"'])*)  # attributes; quoted values stay whole
      \s*\/>                           # the offending trailing slash
    /x

    def self.strip(html)
      html.gsub(VOID_ELEMENT_RE) { "<#{$1}#{$2.rstrip}>" }
    end
  end
end

Jekyll::Hooks.register [:pages, :documents], :post_render do |item|
  # HTML only: other rendered output (the Atom feed, for one) is XML, where
  # the trailing slash is structural, not decorative.
  next unless item.output.to_s.lstrip.start_with?("<!") || item.output.to_s.lstrip.start_with?("<html")

  item.output = Jekyll::VoidElementSlashes.strip(item.output.to_s)
end
