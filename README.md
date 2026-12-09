# Anjul Shukla — Developer Portfolio

A responsive personal portfolio introducing Anjul Shukla, a Java backend developer exploring Generative AI and Retrieval-Augmented Generation.

**Live website:** [https://portfolio-website-puce-five-70.vercel.app](https://portfolio-website-puce-five-70.vercel.app)

## Technologies

- React 19 and TypeScript
- Vite
- Tailwind CSS 4
- Framer Motion
- Lucide React
- React Router

## Features

- Responsive pages for Home, About, Skills, Projects, GenAI & RAG, Journey, and Contact
- Individual StockMate and CustomerFirst project profiles
- Interactive RAG workflow and example inventory assistant
- Motion and transitions that respect reduced-motion preferences
- Accessible contact form with browser validation and a `mailto:` fallback
- Configurable profile photos and resume asset paths
- Page titles, descriptions, Open Graph metadata, and favicon

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Validate and build

```bash
npm run lint
npm run build
npm run preview
```

The production build is written to `dist/`.

## Portfolio assets and content

- Profile photos: `public/images/`
- Project cover artwork: `public/projects/`
- Optional resume PDF: `public/resume/Anjul-Shukla-Resume.pdf`
- Portfolio details, links, skills, projects, and education: `src/data/portfolio.ts`

The contact form opens the visitor's default email application. It does not submit data to a backend.

## Deployment

The site is configured for Vercel's free Hobby plan. Vercel uses the Vite framework preset, `npm run build`, and `dist` as the output directory. The Vercel project is connected to the public GitHub repository; pushes to the production branch (`main`) trigger production deployments.
