import Reveal from "../motion/Reveal.jsx";
import Contacts from "../components/Contacts.jsx";
import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/visit.css";

export default function VisitStrip() {
  const { t, isAr } = useLang();
  const v = t.visit;

  return (
    <section className="visit" id="visit">
      <div className="container visit__inner">
        <Reveal className="visit__lead">
          <p className="eyebrow">{v.eyebrow}</p>
          <h2 className="visit__title">{v.title}</h2>
          <p className="visit__text">{v.text}</p>
          <a className="btn btn--rose" href={site.whatsapp} target="_blank" rel="noreferrer">{v.cta}</a>
        </Reveal>

        <Reveal className="visit__side" delay={90}>
          <div className="visit__block">
            <h3>{v.hoursTitle}</h3>
            <ul>
              {(isAr ? site.hours.ar : site.hours.en).map((line) => <li key={line}>{line}</li>)}
            </ul>
          </div>
          <div className="visit__block">
            <h3>{v.addressTitle}</h3>
            <p>{isAr ? site.area.ar : site.area.en}</p>
            <a className="visit__maplink" href={site.map} target="_blank" rel="noreferrer">{v.mapLabel}</a>
          </div>
          <Contacts className="visit__contacts" />
        </Reveal>
      </div>
    </section>
  );
}
