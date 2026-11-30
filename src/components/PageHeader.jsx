export default function PageHeader({ eyebrow, title, children }) {
  return (
    <header>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-light">
        {eyebrow}
      </p>
      <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-400">{children}</p>
    </header>
  );
}
