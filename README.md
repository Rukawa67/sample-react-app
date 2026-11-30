# React SPA with React Router

[![CI](https://github.com/Rukawa67/sample-react-app/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/Rukawa67/sample-react-app/actions/workflows/ci.yml)

A small single-page application built with React, React Router and Tailwind CSS.

## Features

- Home, About and Contact pages
- Tech stack overview, with a page for React, React Router, Tailwind CSS, Vite and Vercel
- Interactive examples with their source code
- Client-side routing with React Router
- Active page highlighting in the navigation
- "Page not found" view for unknown URLs
- Responsive header styled with Tailwind CSS

## Tech Stack

- [React](https://react.dev/) 18
- [React Router](https://reactrouter.com/) 7
- [Tailwind CSS](https://tailwindcss.com/) 3
- [Vite](https://vite.dev/) 8
- [ESLint](https://eslint.org/) 9

## Getting Started

Requires Node.js 20.19+ or 22.12+.

1. Install dependencies: `npm install`
2. Start the development server: `npm run dev`
3. Open http://localhost:5173 in your browser

## Project Structure

- `src/main.jsx` - Entry point
- `src/App.jsx` - Layout, navigation and routes
- `src/views/` - One component per page
- `src/components/` - Shared components
- `src/demos/` - Interactive examples
- `src/data/stack.js` - Content for the tech stack pages
- `src/index.css` - Tailwind directives and global styles
- `public/` - Static assets
- `tailwind.config.js` - Tailwind theme and content paths
- `postcss.config.js` - PostCSS plugins
- `vite.config.js` - Vite configuration
- `vercel.json` - Rewrite rule for deploying to Vercel

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Continuous Integration

GitHub Actions installs dependencies, runs lint and builds the app on pull requests to `master` and on pushes to `master`. The workflow is in `.github/workflows/ci.yml`.
