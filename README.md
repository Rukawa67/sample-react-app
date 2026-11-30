# Sample React App

[![CI](https://github.com/Rukawa67/sample-react-app/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/Rukawa67/sample-react-app/actions/workflows/ci.yml)

A React single-page app that documents itself. Each of its main tools has a page explaining how the app uses it, with example code.

**Live demo:** [sra.alianzagyc.com](https://sra.alianzagyc.com/)

![Home page with a headline, two buttons and cards for the main tools](docs/screenshots/home.png)

## Features

- A page for React, React Router, Tailwind CSS, Vite and Vercel
- Interactive examples for React, React Router, Tailwind CSS and Vite, shown with their source code
- A package table generated from `package.json`
- Client-side routing, with the active section highlighted in the navigation
- A "Page not found" view for unknown URLs
- A responsive layout for desktop and mobile

| Tool page | Mobile |
| :---: | :---: |
| <img src="docs/screenshots/tool-page.png" alt="React Router page with an interactive example and its source code" width="560"> | <img src="docs/screenshots/mobile.png" alt="Home page on a mobile screen" width="220"> |

## Tech Stack

| Area | Tools |
| --- | --- |
| UI | [React](https://react.dev/) 18 |
| Routing | [React Router](https://reactrouter.com/) 7 |
| Styling | [Tailwind CSS](https://tailwindcss.com/) 3, with Manrope, Open Sans and Roboto Mono from Google Fonts |
| Build | [Vite](https://vite.dev/) 8 |
| Testing | [Vitest](https://vitest.dev/) 5 and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) |
| Linting | [ESLint](https://eslint.org/) 9 |
| CI and hosting | [GitHub Actions](https://docs.github.com/actions) and [Vercel](https://vercel.com/) |

## Technical Decisions

- **Documentation that follows the code.** The example source is imported from the real files with Vite's `?raw` suffix, and the package table reads `package.json`, so neither is copied by hand.
- **Data-driven tool pages.** The cards and the `/stack/:slug` pages come from [`src/data/stack.js`](src/data/stack.js). Adding a tool means adding one entry.
- **Testable routing.** `BrowserRouter` lives in `main.jsx` rather than in `App`, so tests can open the app at any URL with `MemoryRouter`.
- **State in the URL.** The React Router example keeps the selection in the query string, so it survives a refresh and can be shared as a link.
- **Direct links in production.** [`vercel.json`](vercel.json) serves `index.html` for app routes, so opening `/about` directly works.
- **React Router 7 rather than 8.** Version 8 requires React 19, and this app is on React 18.
- **Vitest `vmThreads` pool.** With the default pool, tests failed on Windows when the working directory had a lowercase drive letter.

## Getting Started

Requires Node.js 22.22.2+, 24.15+ or 26+.

```bash
git clone https://github.com/Rukawa67/sample-react-app.git
cd sample-react-app
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run the tests once |
| `npm run test:watch` | Rerun tests as files change |

## Testing

The tests cover page routing, navigation, the "Page not found" view, the package table, the contact link, and the React, React Router and Tailwind CSS examples.

```bash
npm test
```

## CI and Deployment

- [GitHub Actions](.github/workflows/ci.yml) runs lint, tests and the build on pull requests to `master` and on pushes to `master`.
- Vercel creates a preview deployment for pull requests and deploys `master` to production.
- The live demo uses a custom subdomain, set up in Cloudflare and pointing to Vercel.

## Project Structure

```
src/
  main.jsx         Entry point and router setup
  App.jsx          Layout, navigation and routes
  views/           One component per page
  components/      Shared components
  demos/           Interactive examples
  data/            Tech stack content and site settings
  test/setup.js    Test setup
  index.css        Tailwind layers and shared styles
docs/screenshots/  Images used in this README
public/            Static assets
```

Tests (`*.test.jsx`) sit next to the code they cover.
