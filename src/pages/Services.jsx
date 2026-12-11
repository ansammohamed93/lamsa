import { Link } from "react-router-dom";
import Reveal from "../motion/Reveal.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { site } from "../content/site.js";
import "../styles/page-services.css";

export default function Services() {
  const { t } = useLang();
  const p = t.servicesPage;
  usePageTitle(`${p.title} · ${t.common.name}`);

  return (
    <div className="page page--services">
      <div className="container">
        <header className="page__head">
          <p className="eyebrow">{p.eyebrow}</p>
          <h1 className="page__title">{p.title}</h1>
          <p className="page__text">{p.text}</p>
        </header>

        {t.services.groups.map((group, gi) => (
          <section className="svcgroup" key={group.id}>
            <Reveal className="svcgroup__head">
              <h2 className="svcgroup__name">{group.label}</h2>
              <span className="svcgroup__line">{group.line}</span>
            </Reveal>

            <ul className="svcgroup__list">
              {t.catalogue
                .filter((item) => item.group === group.id)
                .map((item, i) => (
                  <Reveal as="li" key={item.id} delay={i * 40}>
                    <Link className="svcrow" to={`/services/${item.id}`}>
                      <span className="svcrow__name">{item.name}</span>
                      <span className="svcrow__blurb">{item.blurb}</span>
                      <span className="svcrow__time">{item.minutes} {t.common.min}</span>
                      <span className="svcrow__price">{item.price} {t.common.currency}</span>
                    </Link>
                  </Reveal>
                ))}
            </ul>
          </section>
        ))}

        <Reveal className="page__foot">
          <p className="page__note">{t.services.note}</p>
          <a className="btn btn--rose" href={site.whatsapp} target="_blank" rel="noreferrer">{t.common.book}</a>
        </Reveal>
      </div>
    </div>
  );
}
