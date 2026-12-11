import { Link } from "react-router-dom";
import ScrollStage from "../motion/ScrollStage.jsx";
import { HERO_SHOTS } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";
import "../styles/hero.css";

// الهيرو: عمود صور مقوّس بيتحرك مع السكرول، والكلام جنبه بيدخل بحركة.
export default function Hero() {
  const { t } = useLang();
  const h = t.hero;

  return (
    <ScrollStage className="hero" height={300} label={h.title}>
      <div className="hero__grid">
        <div className="hero__copy">
          <p className="hero__kicker">{h.kicker}</p>
          <h1 className="hero__title">
            <span className="hero__title-line">{h.title}</span>
          </h1>
          <p className="hero__line">{h.line}</p>
          <div className="hero__actions">
            <a className="btn btn--rose" href={site.whatsapp} target="_blank" rel="noreferrer">
              {h.cta}
            </a>
            <Link className="btn btn--ghost" to="/services">{h.cta2}</Link>
          </div>
          <p className="hero__note">{h.note}</p>
        </div>

        <div className="hero__arch">
          <div className="hero__strip">
            {HERO_SHOTS.map((src, i) => (
              <figure className={`hero__shot hero__shot--${i}`} key={src}>
                <img src={src} alt="" fetchPriority={i === 0 ? "high" : "low"} decoding="async" />
              </figure>
            ))}
          </div>
          <ol className="hero__rail" aria-hidden="true">
            {h.shots.map((cap, i) => (
              <li className={`hero__rail-item hero__rail-item--${i}`} key={cap}>
                <span className="hero__rail-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="hero__rail-cap">{cap}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="hero__cue" aria-hidden="true">
        <span>{h.scroll}</span>
        <i />
      </div>
    </ScrollStage>
  );
}
