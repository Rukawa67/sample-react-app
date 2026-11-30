import PageHeader from '../components/PageHeader';
import StackCards from '../components/StackCards';
import { packages } from '../data/stack';

export default function Stack() {
  return (
    <div>
      <PageHeader eyebrow="Built with" title="Tech stack">
        Pick a tool to see how this app uses it, with an example.
      </PageHeader>
      <div className="mt-6">
        <StackCards />
      </div>

      <section className="mt-14">
        <h2 className="section-title">All packages</h2>
        <p className="mt-1 text-sm text-slate-400">Read directly from package.json.</p>
        <div className="card mt-5 overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-white/[0.03] text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th scope="col" className="py-3 pl-4 pr-2 font-semibold sm:pl-6">Package</th>
                <th scope="col" className="px-2 py-3 font-semibold">Version</th>
                <th scope="col" className="py-3 pl-2 pr-4 font-semibold sm:pr-6">Type</th>
              </tr>
            </thead>
            <tbody>
              {packages.map(({ name, version, type }) => (
                <tr key={name} className="border-t border-white/5 transition-colors hover:bg-white/[0.03]">
                  <td className="py-3 pl-4 pr-2 sm:pl-6">
                    <code className="break-all font-mono text-slate-100">{name}</code>
                  </td>
                  <td className="px-2 py-3 font-mono text-slate-400">{version}</td>
                  <td className="py-3 pl-2 pr-4 text-slate-400 sm:pr-6">{type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
