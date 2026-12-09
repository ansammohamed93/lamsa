import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { site } from "../content/site.js";
import { teamSlugs } from "../content/slugs.js";
import { teamPhotos } from "../content/images.js";
import Reveal from "../components/Reveal.jsx";
import { Link } from "react-router-dom";
import "../styles/pages.css";

const icons = {
  leaf: "M4 20c8 0 14-6 14-14-8 0-14 6-14 14Zm0 0c2-6 6-10 12-12",
  shield: "M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3Z",
  clock: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 4v5l3 2",
};

export default function Studio() {
  const { t, lang } = useLang();
  const page = t.studio;
  usePageTitle(t.nav.studio);

  return (
    <main id="main" className="page">
      <div className="wrap">
        <header className="page-head">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.title}</h1>
        </header>

        <div className="studio-split">
          <Reveal>
            <p className="page-lead">{page.text}</p>
            <blockquote className="studio-pull">{page.quote}</blockquote>
            <dl className="studio-stats">
              {page.stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.value}</dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal className="studio-photo" delay={120}>
            <img src={teamPhotos[teamSlugs[0]]} alt={page.imageAlt} loading="lazy" />
            <p className="studio-photo-note">{site.address[lang]}</p>
          </Reveal>
        </div>

        <section className="feature-block">
          <h2>{page.statsTitle}</h2>
          <div className="feature-grid">
            {page.features.map((f, i) => (
              <Reveal key={f.title} delay={i * 80} className="feature-card">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d={icons[f.icon] || icons.leaf} />
                </svg>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <div className="studio-cta">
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
