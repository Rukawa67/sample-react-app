import { dependencies, devDependencies } from '../../package.json';
import ReactDemo from '../demos/ReactDemo';
import reactDemoSource from '../demos/ReactDemo.jsx?raw';
import RouterDemo from '../demos/RouterDemo';
import routerDemoSource from '../demos/RouterDemo.jsx?raw';
import TailwindDemo from '../demos/TailwindDemo';
import tailwindDemoSource from '../demos/TailwindDemo.jsx?raw';
import ViteDemo from '../demos/ViteDemo';
import viteDemoSource from '../demos/ViteDemo.jsx?raw';
import vercelConfigSource from '../../vercel.json?raw';

const toRows = (group, type) =>
  Object.entries(group).map(([name, version]) => ({ name, version, type }));

export const packages = [
  ...toRows(dependencies, 'Runtime'),
  ...toRows(devDependencies, 'Development'),
];

export const stack = [
  {
    slug: 'react',
    category: 'UI library',
    name: 'React',
    summary: 'A library for building user interfaces from components.',
    usage:
      'Each page is a component in src/views, and the interactive examples keep their data in state.',
    docs: 'https://react.dev/',
    snippetTitle: 'src/demos/ReactDemo.jsx',
    code: reactDemoSource,
    Demo: ReactDemo,
  },
  {
    slug: 'react-router',
    category: 'Routing',
    name: 'React Router',
    summary: 'Client-side routing that picks what to show from the URL, without a full page reload.',
    usage:
      'It handles the navigation, the /stack/:slug pages and the "Page not found" view. The example stores your choice in the query string.',
    docs: 'https://reactrouter.com/',
    snippetTitle: 'src/demos/RouterDemo.jsx',
    code: routerDemoSource,
    Demo: RouterDemo,
  },
  {
    slug: 'tailwind',
    category: 'Styling',
    name: 'Tailwind CSS',
    summary: 'A CSS framework where you style elements by combining small utility classes.',
    usage:
      'Layout, colors and spacing mostly come from utility classes. A custom brand color is defined in tailwind.config.js.',
    docs: 'https://tailwindcss.com/',
    snippetTitle: 'src/demos/TailwindDemo.jsx',
    code: tailwindDemoSource,
    Demo: TailwindDemo,
  },
  {
    slug: 'vite',
    category: 'Build tool',
    name: 'Vite',
    summary: 'A development server and build tool for web projects.',
    usage:
      'It runs the app locally and creates the production build. It also loads the source code shown in these examples.',
    docs: 'https://vite.dev/',
    snippetTitle: 'src/demos/ViteDemo.jsx',
    code: viteDemoSource,
    Demo: ViteDemo,
  },
  {
    slug: 'vercel',
    category: 'Hosting',
    name: 'Vercel',
    summary: 'A hosting platform that can build and deploy a project from its Git repository.',
    usage:
      'The project includes a rewrite rule for Vercel that serves index.html for app routes, so a link such as /about can be opened directly.',
    docs: 'https://vercel.com/docs/frameworks/frontend/vite',
    snippetTitle: 'vercel.json',
    code: vercelConfigSource,
  },
];
