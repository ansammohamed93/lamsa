import Reveal from "../motion/Reveal.jsx";
import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/page-reviews.css";

export default function Reviews() {
  const { t } = useLang();
  const p = t.reviewsPage;
  usePageTitle(`${p.title} · ${t.common.name}`);

  return (
    <div className="page page--reviews">
      <div className="container">
        <header className="page__head">
          <p className="eyebrow">{p.eyebrow}</p>
          <h1 className="page__title">{p.title}</h1>
          <p className="page__text">{p.text}</p>
        </header>

        <ul className="quotes">
          {t.reviews.items.map((item, i) => (
            <Reveal as="li" key={item.name} delay={i * 80} className="quotes__item">
              <blockquote>{item.quote}</blockquote>
              <p><span>{item.name}</span><span>{item.service}</span></p>
            </Reveal>
          ))}
        </ul>

        <Reveal className="page__foot">
          <a className="btn btn--rose" href={site.whatsapp} target="_blank" rel="noreferrer">{t.common.book}</a>
        </Reveal>
      </div>
    </div>
  );
}
