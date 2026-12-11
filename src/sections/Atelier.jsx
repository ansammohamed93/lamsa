import { Link } from "react-router-dom";
import Reveal from "../motion/Reveal.jsx";
import Parallax from "../motion/Parallax.jsx";
import { SCENES } from "../content/photos.js";
import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/atelier.css";

export default function Atelier() {
  const { t, isAr } = useLang();
  const a = t.atelier;

  return (
    <section className="atelier section" id="atelier">
      <div className="container atelier__grid">
        <div className="atelier__media">
          <Parallax shift={-50} className="atelier__big">
            <img src={SCENES.interior} alt="" loading="lazy" decoding="async" />
          </Parallax>
          <Parallax shift={44} className="atelier__small">
            <img src={SCENES.interiorDark} alt="" loading="lazy" decoding="async" />
          </Parallax>
        </div>

        <Reveal className="atelier__panel">
          <p className="eyebrow">{a.eyebrow}</p>
          <h2 className="atelier__title">{a.title}</h2>
          <p className="atelier__text">{a.text}</p>

          <dl className="atelier__facts">
            <div>
              <dt>{a.hoursTitle}</dt>
              <dd>{(isAr ? site.hours.ar : site.hours.en).map((line) => <span key={line}>{line}</span>)}</dd>
            </div>
            <div>
              <dt>{a.addressTitle}</dt>
              <dd><span>{isAr ? site.area.ar : site.area.en}</span></dd>
            </div>
          </dl>

          <Link className="morelink" to="/studio">
            <span>{a.cta}</span>
            <i />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
