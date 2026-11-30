import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div>
      <h2>About</h2>
      <p>
        Sample React App is a small single-page application that documents itself.
        It shows routing, styling and build tooling working together.
      </p>
      <h3 className="mb-2 mt-6 text-lg font-semibold text-slate-100">What it does</h3>
      <ul className="list-disc space-y-1 pl-5">
        <li>Switches between pages without reloading the browser</li>
        <li>Highlights the active section in the navigation</li>
        <li>Shows how the main tools are used, with example code</li>
        <li>Lists its packages directly from package.json</li>
        <li>Shows a &quot;Page not found&quot; view for unknown URLs</li>
      </ul>
      <Link to="/stack" className="mt-6 inline-block text-brand-light underline">
        Explore the tech stack
      </Link>
    </div>
  );
}
