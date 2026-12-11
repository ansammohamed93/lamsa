import { Link } from "react-router-dom";
import Reveal from "../motion/Reveal.jsx";
import Parallax from "../motion/Parallax.jsx";
import SectionHead from "../components/SectionHead.jsx";
import { LOOKS } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/looks.css";

// شبكة تحريرية: كل صورة بسرعة مختلفة، والكلام بيظهر مع الصورة.
export default function LooksGrid() {
  const { t } = useLang();
  const l = t.looks;

  return (
    <section className="looks section" id="looks">
      <div className="container">
        <SectionHead eyebrow={l.eyebrow} title={l.title} text={l.text} more={l.more} to="/looks" />

        <div className="looks__grid">
          {LOOKS.map((look, i) => (
            <Reveal key={look.id} className={`looks__cell looks__cell--${i + 1}`} delay={(i % 3) * 80}>
              <Parallax shift={i % 2 ? -34 : 34} className="looks__frame">
                <img src={look.src} alt={l.captions[look.id]} loading="lazy" decoding="async" />
              </Parallax>
              <span className="looks__cap">{l.captions[look.id]}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
