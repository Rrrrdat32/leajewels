# LEA · LeaJewels.com

A quiet-luxury editorial storefront for jewelry and gifts, built as an **Amazon Associates affiliate guide** (no checkout, no shipping, no dropshipping). Part of the **Ofaba.com** portfolio.

Built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion. No database: the catalog lives in typed files.

## Quick start

```bash
npm install
cp .env.example .env.local   # add your Amazon tracking ID
npm run dev                  # http://localhost:3000
npm run build                # production build
```

## Project structure

```
src/
  app/                 routes (/, /category/[slug], /products/[slug], /guides, /guides/[slug],
                       /disclosure, /privacy, /terms, /contact, sitemap, robots)
  components/          BrandLogo, Header, Footer, ProductGrid, ProductCard, AmazonButton, ...
  data/
    categories.ts      the five categories
    products.ts        the product catalog (SiteStripe links)
    guides.ts          editorial guides and the products they link to
  lib/
    affiliate.ts       link validation + Associates tag
    site.ts            brand settings, nav and the Amazon disclosure text
public/images/         logo-light.png, logo-dark.png, logo-mark.png, favicon.png
```

## Adding or updating a product (2 minutes)

1. On Amazon, open the product while signed in to Associates and use the **SiteStripe** bar: *Get Link → Text* (full link or short `amzn.to` link). Optional: *Get Link → Image* for an image URL.
2. Add an entry to `src/data/products.ts`:

```ts
{
  slug: "gold-twist-hoops",
  title: "Gold Twist Hoop Earrings",
  category: "everyday-jewelry",
  secondaryCategories: ["gifts-under-100"],
  priceTier: "Under $50",
  badge: "Editor's Pick",
  note: "Short editorial note for the card.",
  stylingNotes: "...",
  whoFor: "...",
  careTip: "...",
  amazonUrl: "https://amzn.to/XXXXXXX",
  image: { src: "https://m.media-amazon.com/images/I/XXXX.jpg", alt: "Gold twist hoops" }, // optional
  featured: true,
  addedAt: "2027-01-05",
}
```

3. Commit and push. Vercel redeploys automatically.

Rules built in:
- `amazonUrl` must be `https://amazon.com`, `https://www.amazon.com` or `https://amzn.to`. The build fails if a link is not allowed.
- Every Amazon link opens in a new tab with `rel="nofollow sponsored noopener noreferrer"`.
- Only price **tiers** are shown, never fixed prices (Amazon prices change constantly).
- Products without an image get an elegant illustrated placeholder.
- The starter catalog uses Amazon **search** links as placeholders. Replace each one with the exact SiteStripe product link.
- The site never scrapes Amazon and does not use PA-API 5 or the Creators API.

## Amazon Associates tracking ID

Set `NEXT_PUBLIC_AMAZON_TAG` (for example `leajewels-20`) in Vercel → Project → Settings → Environment Variables, then redeploy. The tag is added to every `amazon.com` link that does not already carry one. `amzn.to` links already include your tag.

The required disclosure, *"As an Amazon Associate I earn from qualifying purchases."*, is shown in the header bar, the footer, product grids, product pages and on `/disclosure`.

## Logos

`BrandLogo` supports `variant="light" | "dark" | "mark"`:

| File | Used for |
| --- | --- |
| `public/images/logo-light.png` | Header: LEA gold-on-cream logo |
| `public/images/logo-dark.png` | Footer: LEA gold-on-charcoal logo |
| `public/images/logo-mark.png` | Monogram icon |
| `public/images/favicon.png` | Favicon source (the live favicon is `src/app/icon.svg`; replace it with `src/app/icon.png` if you prefer) |

The files in the repo are placeholders. Replace them with the final artwork (transparent PNG, about 600×180 px for the wordmarks and 256×256 px for the mark), then set `NEXT_PUBLIC_USE_IMAGE_LOGO=true`. Until then the site uses a typographic LEA logo.

## Domains

The site runs on the generated `*.vercel.app` URL for now. See **DEPLOY.md** to attach **LeaJewels.com** and to set a **301 redirect from LeaJewellery.com to LeaJewels.com** once the custom domains are connected.

<!-- deploy trigger -->
