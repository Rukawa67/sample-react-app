export default function CodeBlock({ title, code }) {
  return (
    <figure className="m-0 overflow-hidden rounded-2xl border border-slate-700 bg-slate-950">
      <figcaption className="border-b border-slate-700 px-4 py-2 text-sm text-slate-400">
        {title}
      </figcaption>
      <pre className="m-0 overflow-x-auto p-4 text-sm leading-relaxed text-slate-200">
        <code>{code.trim()}</code>
      </pre>
    </figure>
  );
}
