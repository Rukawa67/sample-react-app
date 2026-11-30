import { Link } from 'react-router';
import { stack } from '../data/stack';

export default function StackCards() {
  return (
    <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {stack.map(({ slug, name, category, summary }) => (
        <li key={slug}>
          <Link
            to={`/stack/${slug}`}
            className="card group flex h-full flex-col p-6 transition duration-200 hover:-translate-y-1 hover:border-brand/60 hover:bg-white/[0.06]"
          >
            <span className="font-display text-lg font-bold text-slate-50">{name}</span>
            <span className="mt-2 flex-1 text-sm text-slate-400">{summary}</span>
            <span className="mt-5 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-brand-light">
              {category}
              <span aria-hidden="true" className="text-base transition-transform group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
