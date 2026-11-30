export default function ViteDemo() {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
      <dt className="text-slate-400">Mode</dt>
      <dd>{import.meta.env.MODE}</dd>
      <dt className="text-slate-400">Base URL</dt>
      <dd>{import.meta.env.BASE_URL}</dd>
    </dl>
  );
}
