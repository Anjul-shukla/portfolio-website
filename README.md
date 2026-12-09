# Anjul Shukla — Developer Portfolio

A responsive personal portfolio introducing Anjul Shukla, a Java backend developer exploring Generative AI and Retrieval-Augmented Generation.

**Live website:** Deployment pending. The Vercel URL will be added after the first deployment.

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

The site is configured for Vercel's free Hobby plan. Vercel should use the Vite framework preset, `npm run build`, and `dist` as the output directory. Once connected to the public GitHub repository, production deployments can run automatically on pushes to the production branch.

The live website link will be recorded here after deployment is authenticated and verified.
