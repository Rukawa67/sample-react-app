import { useState } from 'react';

export default function ReactDemo() {
  const [count, setCount] = useState(0);

  return (
    <button
      type="button"
      onClick={() => setCount((current) => current + 1)}
      className="rounded-full bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-dark"
    >
      Clicked {count} {count === 1 ? 'time' : 'times'}
    </button>
  );
}
