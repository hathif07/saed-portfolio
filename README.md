# Saed Hathif M — Portfolio

Ultra-premium personal portfolio for Saed Hathif M — Full-Stack Developer, UI/UX Enthusiast, Entrepreneur.

Ultra-minimal black & white Swiss editorial aesthetic. Built with Next.js 15, React, Tailwind, Framer Motion and MongoDB (contact form).

## Stack
- Next.js 15 (App Router)
- React 18
- Tailwind CSS + shadcn primitives
- Framer Motion (subtle premium animations)
- MongoDB (contact message storage)
- Inter font

## Local development

1. Install dependencies

```bash
yarn install
```

2. Create a `.env` file (copy from `.env.example`)

```
MONGO_URL=mongodb://localhost:27017
DB_NAME=portfolio
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

3. Run the dev server

```bash
yarn dev
```

Open http://localhost:3000

## Key files

- `app/layout.js` — root layout, fonts, metadata
- `app/page.js` — the entire portfolio (Hero, About, Skills, Projects, Journey, Interests, Contact, Footer)
- `app/globals.css` — global styles, noise & grid utilities
- `app/api/[[...path]]/route.js` — API routes: `POST /api/contact`, `GET /api/messages`
- `tailwind.config.js` — monochrome design tokens

## Deploy

Any Node host works (Vercel recommended). Set the same env vars in your host dashboard.
