import { Link, useParams } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { site } from "../content/site.js";
import Reveal from "../components/Reveal.jsx";
import "../styles/ledger.css";

const slugify = (name) => name.trim().replace(/\s+/g, "-");

export default function ServiceDetail() {
  const { t, lang } = useLang();
  const { slug } = useParams();
  const item = t.services.items.find((entry) => (entry.id || slugify(entry.name)) === slug);
  usePageTitle(item ? `${item.name} | ${site.name[lang]}` : t.nav.services);

  if (!item) {
    return (
      <main id="main" className="ledger">
        <div className="wrap">
          <p className="ledger-lead">{t.looks.empty}</p>
          <Link to="/services" className="ledger-wa">
            {t.nav.services}
          </Link>
        </div>
      </main>
    );
  }

  const group = t.services.groups.find((entry) => entry.id === item.group);
  const siblings = t.services.items.filter((entry) => entry.group === item.group && entry.name !== item.name);

  return (
    <main id="main" className="ledger">
      <div className="wrap">
        <nav className="ledger-crumbs">
          <Link to="/services">{t.nav.services}</Link>
          <span aria-hidden="true">/</span>
          <span>{group ? group.label : item.group}</span>
        </nav>

        <header className="ticket-head">
          <p className="eyebrow">{group ? group.label : item.group}</p>
          <h1>{item.name}</h1>
          <p className="ledger-lead">{item.note}</p>
        </header>

        <div className="ticket">
          <dl className="ticket-facts">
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
          <div className="ticket-actions">
            <Link to="/contact" className="btn">
              {t.common.book}
            </Link>
            <a
              className="ledger-wa"
              href={"https://wa.me/" + site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.common.whatsapp}
            </a>
          </div>
        </div>

        {siblings.length > 0 && (
          <Reveal as="section" className="ledger-group ledger-group--tight">
            <div className="ledger-group__rail">
              <h2>{t.looks.servicesTitle}</h2>
            </div>
            <ul className="ledger-rows">
              {siblings.map((entry) => (
                <li key={entry.name}>
                  <Link to={"/services/" + (entry.id || slugify(entry.name))} className="ledger-row">
                    <span className="ledger-row__name">{entry.name}</span>
                    <span className="ledger-row__leader" aria-hidden="true" />
                    <span className="ledger-row__price">
                      {entry.price} {t.common.currency}
                    </span>
                    <span className="ledger-row__note">{entry.note}</span>
                    <span className="ledger-row__min">
                      {entry.minutes} {t.common.minute}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </main>
  );
}
