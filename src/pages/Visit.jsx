import Reveal from "../motion/Reveal.jsx";
import Contacts from "../components/Contacts.jsx";
import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/page-visit.css";

export default function Visit() {
  const { t, isAr } = useLang();
  const p = t.visitPage;
  usePageTitle(`${p.title} · ${t.common.name}`);

  return (
    <div className="page page--visit">
      <div className="container">
        <header className="page__head">
          <p className="eyebrow">{p.eyebrow}</p>
          <h1 className="page__title">{p.title}</h1>
          <p className="page__text">{p.text}</p>
        </header>

        <div className="visitpage__grid">
          <Reveal className="visitpage__block">
            <h2>{p.hoursTitle}</h2>
            <ul>
              {(isAr ? site.hours.ar : site.hours.en).map((line) => <li key={line}>{line}</li>)}
            </ul>
          </Reveal>

          <Reveal className="visitpage__block" delay={70}>
            <h2>{p.addressTitle}</h2>
            <p>{isAr ? site.area.ar : site.area.en}</p>
            <a className="visit__maplink" href={site.map} target="_blank" rel="noreferrer">{p.mapLabel}</a>
          </Reveal>

          <Reveal className="visitpage__block" delay={140}>
            <h2>{p.contactTitle || t.footer.contactTitle}</h2>
            <a href={site.phoneHref} className="visitpage__phone" dir="ltr">{site.phoneLabel}</a>
            <Contacts />
          </Reveal>
        </div>

        <Reveal className="page__foot">
          <a className="btn btn--rose" href={site.whatsapp} target="_blank" rel="noreferrer">{t.common.book}</a>
        </Reveal>
      </div>
    </div>
  );
}
