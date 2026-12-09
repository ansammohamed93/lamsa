import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { site } from "../content/site.js";
import { teamSlugs } from "../content/slugs.js";
import { teamPhotos } from "../content/images.js";
import Reveal from "../components/Reveal.jsx";
import LineBuilder from "../components/LineBuilder.jsx";
import "../styles/home.css";

export default function Home() {
  const { t, lang } = useLang();
  usePageTitle(null);

  const hero = t.hero;
  const highlights = t.services.items.slice(0, 3);

  return (
    <main id="main">
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title">
              {hero.title}
              <span className="hero-accent">{hero.titleAccent}</span>
            </h1>
            <p className="hero-text">{hero.text}</p>
            <Link to="/contact" className="btn">
              {hero.primaryCta}
            </Link>
          </div>
          <LineBuilder />
        </div>
      </section>

      <section className="section services-strip">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="eyebrow">{t.services.eyebrow}</p>
            <h2>{t.services.title}</h2>
            <p>{t.services.subtitle}</p>
          </Reveal>
          <div className="strip-grid">
            {highlights.map((item, i) => (
              <Reveal key={item.name} delay={i * 90} className="strip-card">
                <p className="strip-group">{t.looks.groups[item.group]}</p>
                <h3>{item.name}</h3>
                <p className="strip-price">
                  {item.price} {t.common.currency}
                  <span>
                    {item.minutes} {t.common.minute}
                  </span>
                </p>
                <p className="strip-note">{item.note}</p>
              </Reveal>
            ))}
          </div>
          <Link to="/services" className="link-more">
            {t.services.moreLabel}
          </Link>
        </div>
      </section>

      <section className="section studio-band">
        <div className="wrap studio-band-inner">
          <Reveal>
            <p className="eyebrow">{t.studio.eyebrow}</p>
            <h2>{t.studio.title}</h2>
            <p className="studio-text">{t.studio.text}</p>
          </Reveal>
          <Reveal className="studio-quote" delay={120}>
            <p>{t.studio.quote}</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="eyebrow">{t.team.eyebrow}</p>
            <h2>{t.team.title}</h2>
            <p>{t.team.subtitle}</p>
          </Reveal>
          <div className="team-grid">
            {t.team.items.map((person, i) => {
              const slug = teamSlugs[i];
              return (
                <Reveal key={slug} delay={i * 90} className="team-card">
                  <Link to={`/team/${slug}`}>
                    <div className="team-photo">
                      <img src={teamPhotos[slug]} alt={person.name} loading="lazy" />
                    </div>
                    <h3>{person.name}</h3>
                    <p className="team-role">{person.role}</p>
                    <p className="team-years">
                      {person.years} {t.team.yearsLabel}
                    </p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section reviews-band">
        <div className="wrap">
          <Reveal className="reviews-head">
            <p className="eyebrow">{t.reviews.eyebrow}</p>
            <h2>{t.reviews.title}</h2>
            <p className="reviews-rating">{t.reviews.ratingText}</p>
          </Reveal>
          <Reveal className="review-featured" delay={100}>
            <p className="review-quote">{t.reviews.featured.quote}</p>
            <p className="review-who">
              {t.reviews.featured.name}
              <span>{t.reviews.featured.tag}</span>
            </p>
          </Reveal>
          <div className="review-row">
            {t.reviews.items.slice(0, 3).map((r, i) => (
              <Reveal key={r.name} delay={i * 80} className="review-mini">
                <p>{r.quote}</p>
                <p className="review-who">
                  {r.name}
                  <span>{r.tag}</span>
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="book-band">
        <div className="wrap book-band-inner">
          <div>
            <p className="eyebrow">{t.booking.eyebrow}</p>
            <h2>{t.booking.title}</h2>
            <p className="book-text">{t.booking.subtitle}</p>
          </div>
          <div className="book-actions">
            <Link to="/contact" className="btn">
              {t.common.book}
            </Link>
            <a href={`tel:${site.phone}`} className="btn btn-ghost" dir="ltr">
              {site.phoneLabel}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
