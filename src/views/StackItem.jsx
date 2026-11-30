import { Link, useParams } from 'react-router-dom';
import CodeBlock from '../components/CodeBlock';
import { stack } from '../data/stack';
import NotFound from './NotFound';

export default function StackItem() {
  const { slug } = useParams();
  const item = stack.find((entry) => entry.slug === slug);

  if (!item) return <NotFound />;

  const { name, summary, usage, docs, snippetTitle, code, Demo } = item;

  return (
    <article className="flex flex-col gap-6">
      <Link to="/stack" className="self-start text-sm text-brand-light hover:underline">
        ← All tools
      </Link>
      <div>
        <h2>{name}</h2>
        <p>{summary}</p>
      </div>
      <section>
        <h3 className="mb-2 text-lg font-semibold text-slate-100">In this app</h3>
        <p>{usage}</p>
      </section>
      {Demo && (
        <section>
          <h3 className="mb-3 text-lg font-semibold text-slate-100">Try it</h3>
          <div className="rounded-2xl border border-slate-700 p-5">
            <Demo />
          </div>
        </section>
      )}
      <CodeBlock title={snippetTitle} code={code} />
      <a href={docs} target="_blank" rel="noreferrer" className="self-start text-brand-light underline">
        {name} documentation
      </a>
    </article>
  );
}
