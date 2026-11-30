import PageHeader from '../components/PageHeader';

export default function Contact() {
  return (
    <div>
      <PageHeader eyebrow="Get in touch" title="Contact">
        If you have questions about this project, send me an email.
      </PageHeader>
      <div className="card mt-10 max-w-xl p-6">
        <h2 className="section-title">Email</h2>
        <a href="mailto:gartestc@gmail.com" className="button-primary mt-4 max-w-full break-all">
          gartestc@gmail.com
        </a>
      </div>
    </div>
  );
}
