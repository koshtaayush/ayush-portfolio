# Ayush Koshta — Portfolio

Built with Next.js 14, TypeScript. Linen + Violet theme, DM Sans font.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customise your content

**All content lives in one file:** `src/lib/content.ts`

Edit your name, email, work items, testimonials, about text etc. there — no need to touch any component files.

## Deploy to Vercel

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Vercel auto-detects Next.js — just click **Deploy**

Done. Zero config needed.

## Deploy to Netlify

1. Push to GitHub
2. Go to [netlify.com](https://netlify.com) → Add new site → Import from Git
3. Build command: `npm run build`
4. Publish directory: `.next`
5. Click **Deploy**

## Project structure

```
src/
  app/
    layout.tsx      ← SEO metadata, font imports
    page.tsx        ← Page assembly (imports all sections)
    globals.css     ← All styles + Linen/Violet theme vars
  components/
    Nav.tsx         ← Sticky nav with scroll detection
    Hero.tsx        ← Hero + bento grid
    Work.tsx        ← Numbered work list
    Services.tsx    ← Tabbed services
    Sections.tsx    ← About, Testimonials, Contact, Footer
  lib/
    content.ts      ← All your content in one place ← EDIT THIS
```

## Changing your email / links

In `src/lib/content.ts`:

```ts
email: 'your@email.com',
calLink: 'https://cal.com/yourname',
linkedin: 'https://linkedin.com/in/yourname',
github: 'https://github.com/yourname',
resume: '/resume.pdf',   // put resume.pdf in /public
```
