# Deploying LEA (LeaJewels.com)

## 1. Current setup: Vercel default URL only

- GitHub repository: `Rrrrdat32/leajewels` (branch `main`).
- Vercel project imported from that repository, framework preset **Next.js**, default build settings.
- Every push to `main` deploys to production on the generated `*.vercel.app` URL.
- No custom domain is configured in the code, in middleware or in Vercel yet.

## 2. Environment variables (Vercel → Project → Settings → Environment Variables)

| Name | Example | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_AMAZON_TAG` | `leajewels-20` | Your Amazon Associates Tracking ID / Store ID, added as `?tag=` to amazon.com links |
| `NEXT_PUBLIC_SITE_URL` | `https://leajewels.com` | Leave empty until the domain is live; then set it for canonical URLs and the sitemap |
| `NEXT_PUBLIC_USE_IMAGE_LOGO` | `true` | Switch from the typographic logo to the PNG files in `public/images` |

`NEXT_PUBLIC_*` values are baked in at build time: after changing one, open **Deployments** and **Redeploy** the latest deployment.

## 3. Later: attach LeaJewels.com

1. Vercel → Project → **Settings → Domains** → add `leajewels.com` and `www.leajewels.com`.
2. Choose which is primary (recommended: `leajewels.com`) and let Vercel redirect the other one to it.
3. At the domain registrar, add the DNS records Vercel shows (typically an `A` record for the apex to `76.76.21.21` and a `CNAME` for `www` to `cname.vercel-dns.com`), or switch the nameservers to Vercel.
4. Wait for the domains to show **Valid Configuration**; Vercel issues the SSL certificate automatically.
5. Set `NEXT_PUBLIC_SITE_URL=https://leajewels.com` and redeploy.

## 4. Later: 301 redirect LeaJewellery.com → LeaJewels.com (defensive twin)

1. In the same Vercel project → **Settings → Domains**, add `leajewellery.com` and `www.leajewellery.com`.
2. For each one, click **Edit**, choose **Redirect to** `leajewels.com` and set the status code to **301 (Moved Permanently)**.
3. Add the DNS records Vercel shows at the LeaJewellery.com registrar.
4. Test: `curl -I https://leajewellery.com/guides` should return `301` with `location: https://leajewels.com/guides`.

## 5. Amazon Associates checklist

- Add the final site URL (LeaJewels.com) to your Associates account under *Account Settings → Edit Your Website and Mobile App List* once the domain is live.
- Replace the starter Amazon search links in `src/data/products.ts` with exact SiteStripe product links.
- Keep the disclosure text unchanged: "As an Amazon Associate I earn from qualifying purchases."
- Do not show fixed Amazon prices on the site; the price tiers are approximate by design.
