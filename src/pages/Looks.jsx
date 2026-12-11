import Reveal from "../motion/Reveal.jsx";
import { LOOKS } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/page-looks.css";

export default function Looks() {
  const { t } = useLang();
  const p = t.looksPage;
  usePageTitle(`${p.title} · ${t.common.name}`);

  return (
    <div className="page page--looks">
      <div className="container">
        <header className="page__head">
          <p className="eyebrow">{p.eyebrow}</p>
          <h1 className="page__title">{p.title}</h1>
          <p className="page__text">{p.text}</p>
        </header>

        <ul className="lookspage">
          {LOOKS.map((look, i) => (
            <Reveal as="li" key={look.id} delay={(i % 3) * 70} className={`lookspage__cell lookspage__cell--${i + 1}`}>
              <img src={look.src} alt={t.looks.captions[look.id]} loading="lazy" decoding="async" />
              <span className="lookspage__cap">{t.looks.captions[look.id]}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  );
}
