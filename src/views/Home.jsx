import { Link } from 'react-router';
import StackCards from '../components/StackCards';
import { repositoryUrl } from '../data/site';

export default function Home() {
  return (
    <div>
      <section className="mx-auto max-w-3xl py-6 text-center sm:py-10">
        <p className="inline-block rounded-full border border-brand/40 bg-brand/10 px-4 py-1 text-xs font-semibold text-brand-light">
          React · React Router · Tailwind CSS · Vite
        </p>
        <h1 className="mt-6 text-[clamp(1.5rem,8vw,2.25rem)] font-extrabold leading-tight sm:text-5xl sm:leading-tight md:text-6xl md:leading-tight">
          A tour of a{' '}
          <span className="block bg-gradient-to-r from-brand-light to-sky-400 bg-clip-text text-transparent">
            React single-page app
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
          This sample app explains the tools it is built with. Each of the main tools
          has its own page showing how it is used here, with example code.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/stack" className="button-primary">
            Explore the stack
          </Link>
          <a href={repositoryUrl} target="_blank" rel="noreferrer" className="button-secondary">
            View source
          </a>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="section-title">Main tools</h2>
        <StackCards />
      </section>
    </div>
  );
}
