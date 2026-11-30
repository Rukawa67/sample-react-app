import { useSearchParams } from 'react-router-dom';

const fruits = ['apple', 'banana', 'cherry'];

export default function RouterDemo() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selected = searchParams.get('fruit');

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {fruits.map((fruit) => (
          <button
            key={fruit}
            type="button"
            aria-pressed={selected === fruit}
            onClick={() => setSearchParams({ fruit }, { replace: true })}
            className="rounded-full border border-slate-600 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-100 transition hover:bg-slate-700 aria-pressed:border-brand aria-pressed:bg-brand"
          >
            {fruit}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-slate-400">
        Value read from the URL: {selected ?? 'none yet'}
      </p>
    </div>
  );
}
