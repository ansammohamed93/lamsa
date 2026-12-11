import { Link, useParams } from "react-router-dom";
import Reveal from "../motion/Reveal.jsx";
import { servicePhoto } from "../content/photos.js";
import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/page-service.css";

export default function Service() {
  const { id } = useParams();
  const { t, isAr } = useLang();
  const p = t.servicePage;
  const item = t.catalogue.find((s) => s.id === id);
  usePageTitle(item ? `${item.name} · ${t.common.name}` : t.common.name);

  if (!item) {
    return (
      <div className="container page__missing">
        <p>{t.servicesPage.title}</p>
        <Link className="btn btn--ghost" to="/services">{p.back}</Link>
      </div>
    );
  }

  const others = t.catalogue.filter((s) => s.id !== item.id && s.group === item.group).slice(0, 3);
  const group = t.services.groups.find((g) => g.id === item.group);
  const message = encodeURIComponent(
    isAr
      ? `عايزة أحجز ${item.name} في ${t.common.name}`
      : `I'd like to book ${item.name} at ${t.common.name}`
  );

  return (
    <article className="service">
      <div className="container">
        <nav className="service__crumbs">
          <Link to="/services">{p.back}</Link>
          <span aria-hidden="true">/</span>
          <span>{group?.label}</span>
        </nav>

        <div className="service__grid">
          <Reveal className="service__media">
            <img src={servicePhoto(item.id)} alt="" loading="eager" decoding="async" />
          </Reveal>

          <Reveal className="service__body" delay={80}>
            <p className="eyebrow">{group?.label}</p>
            <h1 className="service__title">{item.name}</h1>
            <p className="service__blurb">{item.blurb}</p>

            <dl className="service__facts">
              <div>
                <dt>{p.priceLabel}</dt>
                <dd>{item.price} {t.common.currency}</dd>
              </div>
              <div>
                <dt>{p.durationLabel}</dt>
                <dd>{item.minutes} {t.common.min}</dd>
              </div>
            </dl>

            <div className="service__includes">
              <h2>{p.includesTitle}</h2>
              <ul>
                {item.includes.map((line) => <li key={line}>{line}</li>)}
              </ul>
            </div>

            <a className="btn btn--rose" href={`${site.whatsapp}?text=${message}`} target="_blank" rel="noreferrer">
              {p.bookLabel}
            </a>

            <p className="service__note"><strong>{p.noteTitle}:</strong> {p.note}</p>
          </Reveal>
        </div>

        {others.length > 0 && (
          <section className="service__others">
            <h2>{p.otherTitle}</h2>
            <ul>
              {others.map((other) => (
                <li key={other.id}>
                  <Link to={`/services/${other.id}`}>
                    <span>{other.name}</span>
                    <span>{other.price} {t.common.currency}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  );
}
