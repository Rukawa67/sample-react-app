import { Link, useParams } from 'react-router';
import CodeBlock from '../components/CodeBlock';
import PageHeader from '../components/PageHeader';
import { stack } from '../data/stack';
import NotFound from './NotFound';

export default function StackItem() {
  const { slug } = useParams();
  const item = stack.find((entry) => entry.slug === slug);

  if (!item) return <NotFound />;

  const { name, category, summary, usage, docs, snippetTitle, code, Demo } = item;

  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-8">
      <Link
        to="/stack"
        className="self-start text-sm font-semibold text-slate-400 transition-colors hover:text-white"
      >
        ← All tools
      </Link>
      <PageHeader eyebrow={category} title={name}>
        {summary}
      </PageHeader>
      <section className="card p-6">
        <h2 className="section-title">In this app</h2>
        <p className="mt-2 text-slate-400">{usage}</p>
      </section>
      {Demo && (
        <section>
          <h2 className="section-title">Try it</h2>
          <div className="card mt-3 p-6">
            <Demo />
          </div>
        </section>
      )}
      <CodeBlock title={snippetTitle} code={code} />
      <a href={docs} target="_blank" rel="noreferrer" className="button-secondary self-start">
        {name} documentation
      </a>
    </article>
  );
}
