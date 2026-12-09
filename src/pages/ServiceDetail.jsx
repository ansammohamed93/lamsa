import { Link, useParams } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { site } from "../content/site.js";
import "../styles/pages.css";

const slugify = (name) => name.trim().replace(/\s+/g, "-");

export default function ServiceDetail() {
  const { t, lang } = useLang();
  const { slug } = useParams();
  const item = t.services.items.find((s) => slugify(s.name) === slug);
  usePageTitle(item ? `${item.name} | ${site.name[lang]}` : t.nav.services);

  if (!item) {
    return (
      <main id="main" className="page wrap">
        <p className="page-lead">{t.looks.empty}</p>
        <Link to="/services" className="link-more">
          {t.nav.services}
        </Link>
      </main>
    );
  }

  const group = t.services.groups.find((g) => g.id === item.group);
  const others = t.services.items.filter((s) => s.group === item.group && s.name !== item.name).slice(0, 4);

  return (
    <main id="main" className="page">
      <div className="wrap">
        <nav className="crumbs">
          <Link to="/services">{t.nav.services}</Link>
          <span>/</span>
          <span>{group ? group.label : item.group}</span>
        </nav>

        <header className="detail-head">
          <p className="eyebrow">{group ? group.label : item.group}</p>
          <h1>{item.name}</h1>
          <p className="page-lead">{item.note}</p>
          <dl className="detail-facts">
            <div>
              <dt>{t.looks.totalLabel}</dt>
              <dd>
                {item.price} {t.common.currency}
              </dd>
            </div>
            <div>
              <dt>{t.looks.durationLabel}</dt>
              <dd>
                {item.minutes} {t.common.minute}
              </dd>
            </div>
          </dl>
          <div className="hero-actions">
            <Link to="/contact" className="btn">
              {t.common.book}
            </Link>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              {t.common.whatsapp}
            </a>
          </div>
        </header>

        <section className="detail-more">
          <h2>{t.looks.servicesTitle}</h2>
          <ul className="price-list">
            {others.map((s) => (
              <li key={s.name} className="price-row">
                <Link to={`/services/${slugify(s.name)}`}>
                  <span className="price-name">{s.name}</span>
                  <span className="price-meta">
                    <b>{s.price}</b> {t.common.currency}
                    <i>
                      {s.minutes} {t.common.minute}
                    </i>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
