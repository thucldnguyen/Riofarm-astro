# Korean localization backlog

No translation is included in the visual refresh. Vietnamese remains the default, and current URLs stay intact.

1. **Pilot:** Add a Korean locale at `/ko/` and translate only the homepage and shared navigation/footer. Keep untranslated destinations explicitly Vietnamese until their Korean counterparts exist. Review product terminology with a fluent Korean reader.
2. **Shopping:** Translate the catalog and one flagship product first, then the remaining product pages, cart, checkout, support, and contact. Keep SKUs, prices, images, fulfillment details, and regulatory claims anchored to the same source data. Confirm what can actually be ordered or shipped to each market before publishing new claims.
3. **Editorial:** Translate blog posts individually, starting with the existing Korea-market story. Localize titles, excerpts, alt text, and social metadata.
4. **Release checks for each batch:** Set page language, self-canonical URLs and reciprocal `hreflang` for actual translated pairs. Check Korean typography and wrapping on mobile, intact Vietnamese links, cart and form parity, and sitemap entries. Do not index placeholder translations.

## First release in progress

The pilot adds Vietnamese, English and Korean links and localized landing pages at
/ (default), /en/ and /ko/. Localized landing pages share the orchard opening and
signature journey, then link to the original catalog, checkout, contact form and
journal with clear Vietnamese labels. These destinations and their URLs, prices and
commerce behavior have not changed. Each translated homepage has its own
canonical and reciprocally links the three languages and the default homepage.
The remaining shopping and editorial translation is intentionally not a route
alias or automatic translation.
