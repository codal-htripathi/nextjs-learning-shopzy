# Shopzy

Shopzy is a practice e-commerce storefront built with the Next.js App Router, React Server Components, Client Components, and the DummyJSON REST API.

## Run locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Build and deploy

```bash
pnpm build
```

The static site is generated in `out/`. Netlify is configured by `netlify.toml` to run `pnpm build` and publish `out`.

## Main routes

- `/` - featured products and categories
- `/products` - paginated product catalog
- `/products/[id]` - dynamic product detail
- `/categories` - category index
- `/categories/[slug]` - dynamic category catalog
- `/search` - client-side search and filtering
- `/cart` - persistent shopping cart
