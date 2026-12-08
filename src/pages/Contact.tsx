import PageMeta from '../components/seo/PageMeta';
import { useSearchParams } from 'react-router-dom';
import { business } from '../data/business';
import { services } from '../data/services';
import EnquiryForm from '../components/sections/EnquiryForm';

export default function Contact() {
  const [params] = useSearchParams();
  const slug = params.get('service');
  const service = slug ? services.find((s) => s.slug === slug) : undefined;
  const initialService = service ? service.title : undefined;
  return (
    <>
      <PageMeta title='Contact Jameric Generator Repairs and Service' description='Contact Jameric for generator repairs and servicing.' />
      <section className='contact-section'>
        <div className='container contact-grid'>
          <div>
            <div className='eyebrow'><i className='dot' /> Talk to Jameric</div>
            <h2>Power problems? Let us talk.</h2>
            <p>Call us to discuss a repair, ask about servicing or confirm your visit.</p>
            <a className='phone' href={business.phoneHref}>{business.phoneDisplay}</a>
            <div className="contact-actions">
              <a className="btn" href={business.whatsappHref} target="_blank" rel="noreferrer">WhatsApp us</a>
              <a className="btn outline" href={business.emailHref}>Email Jameric</a>
            </div>
            <small>{business.location}<br /><a href={business.mapsHref} target="_blank" rel="noreferrer">Get directions</a><br />Please call to confirm the workshop address and opening hours.</small>
          </div>
          <div>
            <EnquiryForm initialService={initialService} />
          </div>
        </div>
      </section>
      <section className="map-section" aria-labelledby="location-heading">
        <div className="container">
          <div className="map-heading">
            <div>
              <div className="eyebrow">Find Jameric</div>
              <h2 id="location-heading">Generator service in Germiston</h2>
            </div>
            <a className="btn ghost" href={business.mapEmbedHref} target="_blank" rel="noreferrer">
              Open interactive map
            </a>
          </div>
          <div className="map-frame">
            <div className="map-art">
              <img
                src="/images/location/germiston-map-preview.png"
                alt="Map preview centered on President Street in Germiston, near Germiston Hospital and the Germiston CBD"
                width="1250"
                height="575"
                loading="lazy"
              />
              <a className="map-pin" href={business.mapEmbedHref} target="_blank" rel="noreferrer" aria-label="Open the map at President Street in Germiston">
                <svg viewBox="0 0 32 42" aria-hidden="true">
                  <path d="M16 1C7.7 1 1 7.7 1 16c0 11.2 15 25 15 25s15-13.8 15-25C31 7.7 24.3 1 16 1Z" />
                  <circle cx="16" cy="16" r="5.5" />
                </svg>
              </a>
            </div>
          </div>
          <p className="map-note">
            The map pin indicates President Street in Germiston; please call to confirm the exact workshop entrance.
            Map data © Microsoft, TomTom and <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>.
          </p>
        </div>
      </section>
    </>
  );
}
