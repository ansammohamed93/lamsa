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
      <main id="main" className="roster">
        <div className="wrap">
          <p className="roster-lead">{t.looks.empty}</p>
          <Link to="/team" className="roster-row__cta">
            {t.nav.team}
          </Link>
        </div>
      </main>
    );
  }

  const others = teamSlugs
    .filter((entry) => entry !== slug)
    .map((entry) => ({ slug: entry, person: t.team.items[teamSlugs.indexOf(entry)] }));

  return (
    <main id="main" className="profile">
      <div className="wrap">
        <nav className="ledger-crumbs">
          <Link to="/team">{t.nav.team}</Link>
          <span aria-hidden="true">/</span>
          <span>{person.role}</span>
        </nav>

        <div className="profile-split">
          <div className="profile-photo">
            <img src={teamPhotos[slug]} alt={person.name} />
          </div>
          <div className="profile-body">
            <h1>{person.name}</h1>
            <p className="roster-row__role">{person.role}</p>
            <p className="roster-lead">{person.bio}</p>
            <p className="roster-row__tags">{person.tags.join(" · ")}</p>
            <p className="profile-years">
              {person.years} {t.team.yearsLabel}
            </p>
            <div className="profile-actions">
              <Link to="/contact" className="btn">
                {t.common.book}
              </Link>
              <a
                className="roster-row__cta"
                href={"https://wa.me/" + site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.common.whatsapp}
              </a>
            </div>
          </div>
        </div>

        <section className="profile-others">
          <h2>{t.team.eyebrow}</h2>
          <ul>
            {others.map((entry) => (
              <li key={entry.slug}>
                <Link to={"/team/" + entry.slug}>
                  <img src={teamPhotos[entry.slug]} alt={entry.person.name} loading="lazy" />
                  <span className="profile-others__name">{entry.person.name}</span>
                  <span className="profile-others__role">{entry.person.role}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
