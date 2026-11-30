import { useState } from 'react';

// Tailwind only generates classes it can find as complete strings.
const styles = {
  Brand: 'rounded-full bg-brand text-white',
  Outline: 'rounded-lg border-2 border-brand-light text-brand-light',
  Gradient: 'rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-500 text-slate-950',
};

export default function TailwindDemo() {
  const [style, setStyle] = useState('Brand');

  return (
    <div className="flex flex-col items-start gap-4">
      <div className="flex flex-wrap gap-2">
        {Object.keys(styles).map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={style === name}
            onClick={() => setStyle(name)}
            className="rounded-full border border-slate-600 px-3 py-1 text-sm text-slate-200 aria-pressed:bg-slate-700"
          >
            {name}
          </button>
        ))}
      </div>
      <div className={`px-6 py-4 font-semibold ${styles[style]}`}>
        {styles[style]}
      </div>
    </div>
  );
}
