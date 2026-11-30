export default function CodeBlock({ title, code }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80">
      <figcaption className="border-b border-white/10 bg-white/[0.03] px-5 py-3 font-mono text-xs text-slate-400">
        {title}
      </figcaption>
      <pre className="overflow-x-auto p-5 text-[0.8125rem] leading-6 text-slate-200">
        <code className="font-mono">{code.trim()}</code>
      </pre>
    </figure>
  );
}
