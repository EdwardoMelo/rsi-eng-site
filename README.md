# RSI Engenharia Site

Company website for RSI Engenharia, with service pages, project gallery, contact form, and an admin CMS.

Live site: https://rsi-eng-com-br.vercel.app

## Screenshot

TODO: add a screenshot of the live site.

## Features

- Public pages for services, projects, and contact
- Admin screens backed by the RSI API
- Contact form that can call the email API

## Tech Stack

- React 18, TypeScript, Vite
- React Router, TanStack Query, Axios
- Tailwind CSS, MUI, Radix UI
- Framer Motion

## Getting Started

```bash
npm install
npm run dev
```

The Vite dev server is configured on port 8080.

Copy `.env.example` to `.env` and set:

- `VITE_API_URL`
- `VITE_API_KEY`
- `VITE_API_EMAIL_URL`
- `VITE_API_EMAIL_KEY`

Build with `npm run build`.

## Project Status

The site is deployed on Vercel. Content and auth come from `rsi-api`.
