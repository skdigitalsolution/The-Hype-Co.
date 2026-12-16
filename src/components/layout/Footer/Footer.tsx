import { Link } from 'react-router';
import { COMPANY_CONFIG } from '@/config/company';
import { HEADER_META_TEXT, PRIMARY_NAV_ITEMS } from '@/config/navigation';
import { MagneticCTA } from '@/components/ui/MagneticCTA';
import { useInteraction } from '@/hooks/useInteraction';
import './footer.css';

export function Footer() {
  const { triggerContactAction } = useInteraction();
  const { brandName, contact, region, tagline } = COMPANY_CONFIG;

  return (
    <footer className="site-footer" role="contentinfo" aria-labelledby="site-footer-heading">
      <svg
        className="site-footer-art"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
        fill="none"
      >
        <path d="M-90 550C120 720 454 557 386 355S60 143 92 346c26 169 347 91 493-33 183-155-34-329-100-183-69 154 159 248 343 168 189-82 253-22 234 113-20 135-248 151-237 21 10-119 286-79 407-233 95-121 48-247 121-315M203 982c-60-221 292-390 450-206 72 84 199 123 278 47 171-164-27-276-96-162-90 151 329 121 437-8 96-113 72-200 230-169" />
      </svg>
      <div className="site-footer-upper">
        <div className="site-footer-intro">
          <p>(Have something in mind?)</p>
          <h2 id="site-footer-heading">
            Let&apos;s make
            <br />
            some hype.
          </h2>
          <MagneticCTA
            label={HEADER_META_TEXT.ctaLabel}
            onClick={(event) =>
              triggerContactAction(event, { mode: 'contact', sourceSection: 'footer' })
            }
            dialogId="global-contact"
            size="md"
          />
          <a className="site-footer-email" href={contact.emailHref}>
            {contact.email}
          </a>
        </div>
        <div className="site-footer-info">
          <nav aria-label="Footer navigation">
            <h3>Main menu</h3>
            <ul role="list">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="site-footer-contact">
            <h3>Contact</h3>
            <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
            <p>{region}</p>
          </div>
        </div>
      </div>
      <div className="site-footer-bottom">
        <div className="site-footer-meta">
          <small>
            © {new Date().getFullYear()} {brandName}
          </small>
          <small>{tagline}</small>
        </div>
        <p className="site-footer-brand" aria-hidden="true">
          {brandName}
        </p>
      </div>
    </footer>
  );
}
