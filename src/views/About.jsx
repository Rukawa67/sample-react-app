import { Link } from 'react-router';
import PageHeader from '../components/PageHeader';

const features = [
  'Switches between pages without reloading the browser',
  'Highlights the active section in the navigation',
  'Shows how the main tools are used, with example code',
  'Lists its packages directly from package.json',
  'Shows a "Page not found" view for unknown URLs',
];

export default function About() {
  return (
    <div>
      <PageHeader eyebrow="The project" title="About">
        Sample React App is a small single-page application that documents itself.
        It shows routing, styling and build tooling working together.
      </PageHeader>
      <section className="mt-12">
        <h2 className="section-title">What it does</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {features.map((feature) => (
            <li key={feature} className="card flex gap-3 p-5 text-sm">
              <span aria-hidden="true" className="font-bold text-brand-light">
                ✓
              </span>
              {feature}
            </li>
          ))}
        </ul>
      </section>
      <Link to="/stack" className="button-primary mt-10">
        Explore the tech stack
      </Link>
    </div>
  );
}
