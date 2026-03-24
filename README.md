This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

![screenshot](public/screenshot.png)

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

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deployment and Operations Notes

https://assignment-2-next-js-liammatheson.vercel.app/

Deployment & Operations Notes
Platform: Vercel (Next.js optimized hosting)
Environment Setup:
The app requires one environment variable to run:
SQLITECLOUD_URL=sqlitecloud://...
This is set in the Vercel dashboard under Project Settings → Environment Variables. It is never committed to the repository.
Secrets Management:

The database connection string is stored as a Vercel environment variable, not in code
.env.local is listed in .gitignore and never pushed to GitHub
All database access happens server-side through API routes — the connection string is never exposed to the browser

Caveats:

The SQLiteCloud free tier has a connection limit — the app uses connection pooling/reuse via dbInstance to mitigate this
Vercel serverless functions are stateless, so the dbInstance singleton resets between cold starts
The app requires Node.js 18+ (handled automatically by Vercel)
