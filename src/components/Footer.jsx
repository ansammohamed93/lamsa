import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";
import Contacts from "./Contacts.jsx";
import "../styles/footer.css";

export default function Footer() {
  const { t, isAr } = useLang();
  const f = t.footer;
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <Link to="/" className="footer__brand">{t.common.name}</Link>
          <p className="footer__blurb">{isAr ? site.area.ar : site.area.en}</p>
        </div>

        <div className="footer__grid">
          <div className="footer__col">
            <h3>{f.linksTitle}</h3>
            <ul>
              <li><Link to="/services">{t.nav.services}</Link></li>
              <li><Link to="/looks">{t.nav.looks}</Link></li>
              <li><Link to="/studio">{t.nav.studio}</Link></li>
              <li><Link to="/visit">{t.nav.visit}</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h3>{f.contactTitle}</h3>
            <ul>
              <li><span>{isAr ? site.city.ar : site.city.en}</span></li>
              <li><Contacts /></li>
            </ul>
          </div>

          <div className="footer__col">
            <h3>{f.hoursTitle}</h3>
            <ul>
              {(isAr ? site.hours.ar : site.hours.en).map((line) => (
                <li key={line}><span>{line}</span></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} {t.common.name}</span>
          <span className="footer__demo">{t.common.demo}</span>
        </div>
      </div>
    </footer>
  );
}
