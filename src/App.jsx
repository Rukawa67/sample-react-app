import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Home from './views/Home';
import About from './views/About';
import Stack from './views/Stack';
import StackItem from './views/StackItem';
import Contact from './views/Contact';
import NotFound from './views/NotFound';

function App() {
  const navClass = ({ isActive }) =>
    isActive
      ? 'inline-block rounded-full bg-brand px-4 py-2 text-sm font-medium text-white shadow-sm shadow-brand/40 transition hover:bg-brand-dark'
      : 'inline-block rounded-full border border-slate-600 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-slate-400 hover:bg-slate-700';

  return (
    <Router>
      <div className="w-full max-w-6xl">
        <header className="mx-auto mt-8 rounded-[2rem] border border-slate-700 bg-slate-950/95 p-6 shadow-nav backdrop-blur-xl sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <NavLink to="/" className="text-xl font-semibold text-slate-100 tracking-tight">
                Sample React App
              </NavLink>
              <p className="mt-1 text-sm text-slate-400">
                A guided tour of the tools behind this app.
              </p>
            </div>
            <nav>
              <ul className="flex flex-wrap items-center justify-center gap-3">
                <li>
                  <NavLink to="/" className={navClass} end>
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/stack" className={navClass}>
                    Stack
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/about" className={navClass}>
                    About
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/contact" className={navClass}>
                    Contact
                  </NavLink>
                </li>
              </ul>
            </nav>
          </div>
        </header>

        <main className="mt-8 rounded-[2rem] border border-slate-700 bg-slate-900/95 p-6 shadow-xl backdrop-blur-xl sm:p-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/stack" element={<Stack />} />
            <Route path="/stack/:slug" element={<StackItem />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
