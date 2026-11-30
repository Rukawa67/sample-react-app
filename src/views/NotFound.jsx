import { Link, useLocation } from 'react-router-dom';

export default function NotFound() {
  const { pathname } = useLocation();

  return (
    <div className="text-center">
      <h2>Page not found</h2>
      <p className="break-words">
        There is no page at <code>{pathname}</code>.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-full bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-dark"
      >
        Back to home
      </Link>
    </div>
  );
}
