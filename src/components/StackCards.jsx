import { Link } from 'react-router-dom';
import { stack } from '../data/stack';

export default function StackCards() {
  return (
    <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {stack.map(({ slug, name, summary }) => (
        <li key={slug}>
          <Link
            to={`/stack/${slug}`}
            className="block h-full rounded-2xl border border-slate-700 bg-slate-800/60 p-5 transition hover:border-brand-light hover:bg-slate-800"
          >
            <span className="block font-semibold text-slate-100">{name}</span>
            <span className="mt-2 block text-sm text-slate-400">{summary}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
