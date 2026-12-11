import Reveal from "../motion/Reveal.jsx";
import { SCENES } from "../content/photos.js";
import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/bridal.css";

export default function Bridal() {
  const { t } = useLang();
  const b = t.bridal;

  return (
    <section className="bridal" id="bridal">
      <div className="bridal__media">
        <img src={SCENES.bridal} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="container bridal__inner">
        <Reveal className="bridal__card">
          <p className="eyebrow">{b.eyebrow}</p>
          <h2 className="bridal__title">{b.title}</h2>
          <p className="bridal__text">{b.text}</p>
          <a className="btn btn--rose" href={site.whatsapp} target="_blank" rel="noreferrer">{b.cta}</a>
        </Reveal>
      </div>
    </section>
  );
}
