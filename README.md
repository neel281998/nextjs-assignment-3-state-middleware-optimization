# Assignment 3: State Management, Middleware & Optimization (Next.js)

A standalone Next.js project demonstrating Context API global state, Edge Middleware route protection, `next/image` optimization, Incremental Static Regeneration (ISR), and link prefetching.

## Features
- **Context API (`context/UserContext.js`)**: Maintains logged-in user `name` and `email` globally, provides `updateUser()`, wraps `_app.js`, and renders the user's name in the header across all pages.
- **Middleware Protection (`middleware.js`)**: Edge-compatible JWT cookie verification (`jose`) protects `/dashboard` (and `/profile`), redirecting unauthenticated users to `/login?redirect=...`.
- **Image Optimization (`pages/products/index.js`)**: Replaces every `<img>` tag with `<Image>` from `next/image` with varied explicit `width`/`height` dimensions (`400×260` priority featured cards and `240×180` lazy-loaded grid items).
- **ISR News Page (`pages/news.js`)**: Uses `getStaticProps` with `revalidate: 10` and displays the exact `lastUpdated` timestamp.
- **Prefetch Navigation (`components/Layout.js`)**: Main navigation links use `<Link prefetch={true}>` with system UI fonts for fast loading and high Lighthouse scores.

## Demo Login Credentials
- **Email**: `alex@nextjs-demo.dev`
- **Password**: `Demo@123`

## Local Setup
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run start
```

## Push to GitHub & Deploy on Vercel
```bash
git remote add origin <your-github-repo-url>
git branch -M main
git push -u origin main
```
1. Visit https://vercel.com and import your GitHub repository.
2. Optionally set `JWT_SECRET` in Vercel Environment Variables.
3. Click **Deploy**.
