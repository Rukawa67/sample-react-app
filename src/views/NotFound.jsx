import { Link, useLocation } from 'react-router';

export default function NotFound() {
  const { pathname } = useLocation();

  return (
    <div className="py-10 text-center">
      <p
        aria-hidden="true"
        className="bg-gradient-to-r from-brand-light to-sky-400 bg-clip-text font-display text-8xl font-extrabold text-transparent"
      >
        404
      </p>
      <h1 className="mt-4 text-3xl font-extrabold">Page not found</h1>
      <p className="mt-4 break-words text-slate-400">
        There is no page at <code className="font-mono text-slate-200">{pathname}</code>.
      </p>
      <Link to="/" className="button-primary mt-8">
        Back to home
      </Link>
    </div>
  );
}
