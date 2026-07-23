# VÄNTÉ V8 Architecture

## Current prototype layers
- Presentation: static HTML/CSS with progressive JavaScript interactions.
- Catalog data: `data/products.json`.
- Collection policy: `data/collections.json`.
- Client state: localStorage for bag, wishlist and essential privacy acknowledgement.
- Admin: `admin.html` is an operations prototype only.

## Recommended production migration
1. Component framework: Next.js or equivalent SSR/SSG framework.
2. Commerce: headless commerce backend as the source of truth for products, variants, inventory, carts, orders and discounts.
3. CMS: editorial content, campaigns, journal, Maison and collection storytelling.
4. Identity: secure customer authentication; role/access claims for Public, Private and Atelier.
5. Payments: hosted/tokenized payment provider. Never handle raw card details in VÄNTÉ application code.
6. Media: responsive image CDN plus adaptive video delivery.
7. Search: indexed catalog/editorial search with access filtering.
8. Observability: error tracking, performance monitoring and consent-aware analytics.

## Access policy
- Public: Essentials/current public editions.
- Private: authenticated membership claim required.
- Atelier: explicit invitation/entitlement required.
Enforce access server-side. UI hiding is not security.

## Performance budgets
- Avoid WebGL on initial route.
- Lazy-load experimental worlds only after user intent.
- Responsive AVIF/WebP imagery.
- Respect `prefers-reduced-motion`.
- Target Core Web Vitals before adding visual effects.

## Security
- Server-side validation for price, inventory, discounts and access.
- CSP, secure cookies, CSRF protection where applicable, rate limiting.
- No secrets in client JavaScript.
