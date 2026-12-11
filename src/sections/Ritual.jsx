import Reveal from "../motion/Reveal.jsx";
import SectionHead from "../components/SectionHead.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/ritual.css";

export default function Ritual() {
  const { t } = useLang();
  const r = t.ritual;

  return (
    <section className="ritual section" id="ritual">
      <div className="container">
        <SectionHead eyebrow={r.eyebrow} title={r.title} />
        <ol className="ritual__list">
          {r.steps.map((step, i) => (
            <Reveal as="li" key={step.title} className="ritual__step" delay={i * 90}>
              <span className="ritual__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="ritual__title">{step.title}</h3>
              <p className="ritual__text">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
