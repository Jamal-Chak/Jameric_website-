import Header from './Header';
import Footer from './Footer';
import { business } from '../../data/business';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <div className="mobile-contact-bar" aria-label="Quick contact actions">
        <a href={business.phoneHref}>Call now</a>
        <a href={business.whatsappHref} target="_blank" rel="noreferrer">WhatsApp</a>
      </div>
    </>
  );
}
