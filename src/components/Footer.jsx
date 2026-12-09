import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";
import DemoNotice from "./DemoNotice.jsx";

export default function Footer() {
  const { t, lang } = useLang();

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <p className="footer-name">{site.name[lang]}</p>
          <p className="footer-about">{t.footer.about}</p>
        </div>

        <div>
          <p className="footer-title">{t.footer.linksTitle}</p>
          <ul className="footer-list">
            <li>
              <Link to="/services">{t.nav.services}</Link>
            </li>
            <li>
              <Link to="/looks">{t.nav.looks}</Link>
            </li>
            <li>
              <Link to="/studio">{t.nav.studio}</Link>
            </li>
            <li>
              <Link to="/team">{t.nav.team}</Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="footer-title">{t.footer.contactTitle}</p>
          <ul className="footer-list">
            <li>
              <a href={`tel:${site.phone}`} dir="ltr">
                {site.phoneLabel}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} dir="ltr">
                {site.email}
              </a>
            </li>
            <li>{site.address[lang]}</li>
          </ul>
        </div>

        <div>
          <p className="footer-title">{t.footer.hoursTitle}</p>
          <ul className="footer-list">
            {t.contact.hours.map((h) => (
              <li key={h.days}>
                <span>{h.days}</span>
                <span className="footer-time" dir="ltr">
                  {h.time}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <p>
          © {new Date().getFullYear()} {site.name[lang]}. {t.footer.rights}
        </p>
        <p>
          {t.footer.credit.replace("{name}", site.designer)}
        </p>
      </div>
      <DemoNotice />
    </footer>
  );
}
