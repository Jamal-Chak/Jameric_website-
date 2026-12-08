import PageMeta from '../components/seo/PageMeta';
import { services } from '../data/services';
import { Link } from 'react-router-dom';

export default function Services() {
  return (
    <>
      <PageMeta
        title="Services | Jameric Generator Repairs & Service"
        description="Generator repairs, servicing and fault finding in Germiston, Gauteng."
      />
      <div className="container page-hero">
        <div className="breadcrumb">Services</div>
        <h1>Generator repairs and servicing.</h1>
        <p>Choose a service to learn more, or call to discuss what's happening with your equipment.</p>
      </div>
      <section className="container section" style={{ paddingTop: 0 }}>
        <div className="services-grid">
          {services.map((s, i) => (
            <article className="service-card" key={s.slug}>
              <img
                className="service-card-image"
                src={i === 0 ? '/images/services/generator-repair.jpg' : i === 1 ? '/images/services/generator-servicing.jpg' : '/images/detail/generator-diagnostics.jpg'}
                alt={i === 0 ? 'Technician repairing mechanical generator equipment' : i === 1 ? 'Technician inspecting machinery during maintenance' : 'Detailed electrical control and diagnostic system'}
                loading="lazy"
                width={1600}
                height={1067}
              />
              <div className="num">0{i + 1} <span>↗</span></div>
              <h3>{s.title}</h3>
              <p>{s.short}</p>
              <Link className="link" to={s.route}>Learn more →</Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
