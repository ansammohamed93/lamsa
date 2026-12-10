import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { site } from "../content/site.js";
import Reveal from "../components/Reveal.jsx";
import "../styles/ledger.css";

const slugify = (name) => name.trim().replace(/\s+/g, "-");

export default function Services() {
  const { t } = useLang();
  const page = t.services;
  usePageTitle(`${t.nav.services} | ${t.meta.title.split("|")[0].trim()}`);

  const groups = page.groups.map((group) => ({
    ...group,
    items: page.items.filter((item) => item.group === group.id),
  }));

  return (
    <main id="main" className="ledger">
      <div className="wrap">
        <header className="ledger-head">
          <div>
            <p className="eyebrow">{page.eyebrow}</p>
            <h1>{page.title}</h1>
          </div>
          <div className="ledger-head__side">
            <p className="ledger-lead">{page.subtitle}</p>
            <nav className="ledger-index" aria-label={page.eyebrow}>
              {groups.map((group) => (
                <a key={group.id} href={"#" + group.id}>
                  {group.label}
                </a>
              ))}
            </nav>
          </div>
        </header>

        {groups.map((group) => (
          <Reveal key={group.id} as="section" id={group.id} className="ledger-group">
            <div className="ledger-group__rail">
              <h2>{group.label}</h2>
            </div>
            <ul className="ledger-rows">
              {group.items.map((item) => (
                <li key={item.name}>
                  <Link to={"/services/" + (item.id || slugify(item.name))} className="ledger-row">
                    <span className="ledger-row__name">{item.name}</span>
                    <span className="ledger-row__leader" aria-hidden="true" />
                    <span className="ledger-row__price">
                      {item.price} {t.common.currency}
                    </span>
                    <span className="ledger-row__note">{item.note}</span>
                    <span className="ledger-row__min">
                      {item.minutes} {t.common.minute}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}

        <footer className="ledger-foot">
          <p>{page.priceNote}</p>
          <div className="ledger-foot__actions">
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
        </footer>
      </div>
    </main>
  );
}
