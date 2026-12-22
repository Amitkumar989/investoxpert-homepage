# InvestoXpert Homepage

The InvestoXpert homepage brings property discovery, market information, and the company's services together in one page. It is built with Next.js, React, TypeScript, and Tailwind CSS.

Live site: [investoxpert-homepage-iota.vercel.app](https://investoxpert-homepage-iota.vercel.app)

## Getting started

Use Node.js and npm, then install the project dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Changes to the source files appear as you work.

## Available commands

```bash
npm run dev    # Start the development server
npm run build  # Create a production build
npm start      # Serve the production build locally
npm run lint   # Run ESLint
```

Run `npm run build` before `npm start`.

## How the page is put together

`src/app/page.tsx` defines the order of the homepage sections and delegates each section to a component in `src/components/sections/`. Keeping sections separate makes it straightforward to adjust one part of the page without turning the page component into a large block of markup.

Homepage content and its TypeScript types live in `src/data/homepage.ts`. Section components use this module for the repeated content such as project cards, market listings, and testimonials. Images and other static assets are served from `public/`.

The shared document metadata and font setup are in `src/app/layout.tsx`. Global styles, design tokens, and Tailwind CSS setup are in `src/app/globals.css`. Most sections render as regular React components; the search bar, project grid, FAQ accordion, and testimonials use client components for their interactive controls.

## Project layout

```text
src/
  app/                 App Router page, layout, and global styles
  components/sections/ Homepage sections and interactive controls
  data/                Homepage content and TypeScript types
public/                Images, logos, and other static assets
```
