import StackCards from '../components/StackCards';
import { packages } from '../data/stack';

export default function Stack() {
  return (
    <div>
      <h2>Tech stack</h2>
      <p>Pick a tool to see how this app uses it, with an example.</p>
      <StackCards />

      <h3 className="mb-2 mt-8 text-lg font-semibold text-slate-100">All packages</h3>
      <p className="text-sm text-slate-400">Read directly from package.json.</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="text-slate-400">
            <tr>
              <th scope="col" className="py-2 pr-2 sm:pr-4 font-medium">Package</th>
              <th scope="col" className="py-2 pr-2 sm:pr-4 font-medium">Version</th>
              <th scope="col" className="py-2 font-medium">Type</th>
            </tr>
          </thead>
          <tbody>
            {packages.map(({ name, version, type }) => (
              <tr key={name} className="border-t border-slate-800">
                <td className="py-2 pr-2 sm:pr-4"><code className="break-all">{name}</code></td>
                <td className="py-2 pr-2 sm:pr-4">{version}</td>
                <td className="py-2">{type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
