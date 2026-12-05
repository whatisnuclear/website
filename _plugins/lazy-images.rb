# Native lazy-loading makes the browser fetch an image only when it is close to
# the viewport, so the many off-screen photos on a page no longer all load up
# front. This rewrites each page's final HTML once, after rendering
# (:site :post_render), adding loading="lazy" and decoding="async" to content
# images.
#
# To keep lazy-loading from hurting the largest contentful paint (LCP):
#   - the navbar logo (inside the first <nav>) is left eager; it is tiny
#   - the first real content image is left eager as the likely LCP element;
#     author avatars (class rounded-circle) are skipped when choosing it, since
#     a 40px or 100px avatar is never the LCP image
# Anything already lazy (echo.js data-echo / data-echo-background) or carrying
# an explicit loading= attribute is left untouched, so the echo.js galleries and
# any hand-tuned tags keep working as before.
module Jekyll
  module LazyImages
    IMG_TAG = /<img\b[^>]*>/i
    NAV_CLOSE = %r{</nav>}i
    ALREADY_LAZY = /\bloading\s*=|data-echo/i
    AVATAR = /rounded-circle/

    def self.transform(html)
      nav_end = (m = html.match(NAV_CLOSE)) ? m.end(0) : 0
      first_content_img = true

      html.gsub(IMG_TAG) do |tag|
        pos = Regexp.last_match.begin(0)
        next tag if pos < nav_end
        next tag if tag.match?(ALREADY_LAZY)

        if first_content_img && !tag.match?(AVATAR)
          first_content_img = false
          next tag
        end

        tag.sub(/\A<img/i, '<img loading="lazy" decoding="async"')
      end
    end
  end
end

Jekyll::Hooks.register :site, :post_render do |site|
  (site.pages + site.documents).each do |doc|
    next unless doc.respond_to?(:output) && doc.output.is_a?(String)

    doc.output = Jekyll::LazyImages.transform(doc.output)
  end
end