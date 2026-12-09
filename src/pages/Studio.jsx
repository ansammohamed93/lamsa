import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { site } from "../content/site.js";
import Reveal from "../components/Reveal.jsx";
import "../styles/pages.css";

export default function Studio() {
  const { t, lang } = useLang();
  const page = t.studio;
  usePageTitle(t.nav.studio);

  return (
    <main id="main" className="atelier">
      <section className="atelier-statement">
        <div className="wrap">
          <p className="eyebrow">{page.eyebrow}</p>
          <blockquote>{page.quote}</blockquote>
        </div>
      </section>

      <div className="wrap">
        <div className="atelier-story">
          <h1>{page.title}</h1>
          <p>{page.text}</p>
          <p className="atelier-place">{site.address[lang]}</p>
        </div>

        <section className="atelier-figures">
          <h2>{page.statsTitle}</h2>
          <dl className="atelier-numbers">
          {page.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
          </dl>
        </section>

        <section className="atelier-notes">
          <ol>
            {page.features.map((feature, index) => (
              <Reveal as="li" key={feature.title} delay={index * 70}>
                <span className="atelier-notes__no" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        <div className="atelier-cta">
          <Link to="/team" className="btn">
            {t.nav.team}
          </Link>
          <Link to="/contact" className="btn btn-ghost">
            {t.common.book}
          </Link>
        </div>
      </div>
    </main>
  );
}
