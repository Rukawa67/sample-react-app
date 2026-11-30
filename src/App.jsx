import { Link, Routes, Route, NavLink } from 'react-router';
import { repositoryUrl } from './data/site';
import Home from './views/Home';
import About from './views/About';
import Stack from './views/Stack';
import StackItem from './views/StackItem';
import Contact from './views/Contact';
import NotFound from './views/NotFound';

const links = [
  { to: '/', label: 'Home' },
  { to: '/stack', label: 'Stack' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const navClass = ({ isActive }) =>
  `block rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
    isActive
      ? 'bg-brand/20 text-brand-light'
      : 'text-slate-400 hover:bg-white/5 hover:text-white'
  }`;

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-slate-950/75 backdrop-blur-lg">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-5 py-3 sm:flex-row sm:justify-between">
          <Link to="/" className="flex items-center gap-2.5 font-display text-lg font-extrabold text-white">
            <span
              aria-hidden="true"
              className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-brand to-sky-500 text-sm"
            >
              R
            </span>
            Sample React App
          </Link>
          <nav aria-label="Main">
            <ul className="flex gap-1">
              {links.map(({ to, label }) => (
                <li key={to}>
                  <NavLink to={to} className={navClass} end={to === '/'}>
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:py-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/stack" element={<Stack />} />
          <Route path="/stack/:slug" element={<StackItem />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-5 py-6 text-sm text-slate-400 sm:flex-row sm:justify-between">
          <p>A guided tour of the tools behind this app.</p>
          <a
            href={repositoryUrl}
            target="_blank"
            rel="noreferrer"
            className="font-semibold transition-colors hover:text-white"
          >
            Source on GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
