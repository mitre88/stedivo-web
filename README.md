# Stedivo Web

Product, privacy, terms, and support website for the Stedivo iPhone app.

## Stack

- Next.js 15 App Router with strict TypeScript
- Tailwind CSS 4
- next-intl for English, Spanish, and French
- next-themes for system, light, and dark appearance
- Framer Motion for restrained section transitions
- Radix-based shadcn/ui components

## Local development

```bash
npm install
npm run dev
```

The default English routes are `/`, `/privacy`, `/support`, and `/terms`. Spanish and French use `/es/*` and `/fr/*`.

Set `NEXT_PUBLIC_SITE_URL` when deploying to a different production domain so canonical, sitemap, and robots URLs remain accurate.

## Source assets

The icon and product screenshots are copied from the verified Stedivo iOS workspace. Their source paths are documented in `docs/web-design-research.md` and the parent workspace’s verification manifest.
