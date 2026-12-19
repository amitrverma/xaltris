This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Edit `src/app/page.tsx` to update the homepage. Fast Refresh updates the browser when you save.

Development uses `.next-dev/` so a production build can replace `.next/` while the dev server stays running. After switching from the old shared output directory, restart any dev server that has not restarted automatically and reload the browser once.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Website content

Add approved quotes and LinkedIn attribution to `src/components/testimonials.json`. Set `audience` to `clients` for the homepage or `colleagues` for About. Readers can browse one quote at a time using the previous and next buttons.

The company profile PDF is rendered from the standalone `/profile` page. Start the local site and run `python scripts/render_profiles.py --port 3000` with Playwright and its Chromium browser installed. Check the single A4 page and its links in `public/profile-assets/xaltris-profile.pdf`. The older case study URL redirects to that file.

The separate Fractional CTO PDF still uses the print layout in `scripts/company-profile.html`. Regenerate it with `python scripts/render_profiles.py --fractional-cto`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
