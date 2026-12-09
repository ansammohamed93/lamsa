import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { site } from "../content/site.js";
import Contacts from "../components/Contacts.jsx";
import Reveal from "../components/Reveal.jsx";
import "../styles/contact.css";

export default function Contact() {
  const { t } = useLang();
  const page = t.contact;
  usePageTitle(t.nav.contact);

  return (
    <main id="main" className="page">
      <div className="wrap">
        <header className="page-head">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p className="page-lead">{page.whatsappText}</p>
        </header>

        <div className="contact-grid">
          <Reveal className="booking-panel">
            <p className="side-title">{page.hoursTitle}</p>
            <ul className="hours-list">
              {page.hours.map((h) => (
                <li key={h.days}>
                  <span>{h.days}</span>
                  <span dir="ltr">{h.time}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <aside className="contact-side">
            <div className="side-card side-card-accent">
              <p className="side-title">{page.whatsappTitle}</p>
              <Contacts />
            </div>

            <div className="side-card">
              <p className="side-title">{page.addressTitle}</p>
              <div className="side-address">
                <p className="side-city">{t.common.city}</p>
                <a
                  className="contacts__btn"
                  href={site.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={page.mapLabel}
                  title={page.mapLabel}
                >
                  <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
                    <circle cx="12" cy="10" r="2.6" />
                  </svg>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
