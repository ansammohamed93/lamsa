import { Link, useParams } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { teamSlugs } from "../content/slugs.js";
import { teamPhotos } from "../content/images.js";
import { site } from "../content/site.js";
import "../styles/pages.css";

export default function TeamMember() {
  const { t } = useLang();
  const { slug } = useParams();
  const index = teamSlugs.indexOf(slug);
  const person = index >= 0 ? t.team.items[index] : null;
  usePageTitle(person ? `${person.name} | ${t.team.eyebrow}` : t.nav.team);

  if (!person) {
    return (
      <main id="main" className="page wrap">
        <p className="page-lead">{t.looks.empty}</p>
        <Link to="/team" className="link-more">
          {t.nav.team}
        </Link>
      </main>
    );
  }

  const otherSlugs = teamSlugs.filter((s) => s !== slug);
  const others = otherSlugs.map((s) => ({
    slug: s,
    person: t.team.items[teamSlugs.indexOf(s)],
  }));

  return (
    <main id="main" className="page">
      <div className="wrap">
        <nav className="crumbs">
          <Link to="/team">{t.nav.team}</Link>
          <span>/</span>
          <span>{person.role}</span>
        </nav>

        <div className="member-split">
          <div className="member-photo">
            <img src={teamPhotos[slug]} alt={person.name} />
          </div>
          <div className="member-body">
            <h1>{person.name}</h1>
            <p className="team-role">{person.role}</p>
            <p className="page-lead">{person.bio}</p>
            <ul className="tag-row">
              {person.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <p className="member-years">
              {person.years} {t.team.yearsLabel}
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn">
                {t.common.book}
              </Link>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                {t.common.whatsapp}
              </a>
            </div>
          </div>
        </div>

        <section className="detail-more">
          <h2>{t.team.eyebrow}</h2>
          <ul className="member-others">
            {others.map(({ slug: s, person: p }) => (
              <li key={s}>
                <Link to={`/team/${s}`}>
                  <img src={teamPhotos[s]} alt={p.name} loading="lazy" />
                  <span>{p.name}</span>
                  <span className="team-role">{p.role}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
