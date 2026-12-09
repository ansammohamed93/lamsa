import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { teamSlugs } from "../content/slugs.js";
import { teamPhotos } from "../content/images.js";
import Reveal from "../components/Reveal.jsx";
import "../styles/pages.css";

export default function Team() {
  const { t } = useLang();
  const page = t.team;
  usePageTitle(t.nav.team);

  return (
    <main id="main" className="page">
      <div className="wrap">
        <header className="page-head">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p className="page-lead">{page.subtitle}</p>
        </header>

        <div className="team-list">
          {page.items.map((person, i) => {
            const slug = teamSlugs[i];
            return (
              <Reveal key={slug} className="team-row" delay={i * 70}>
                <div className="team-row-photo">
                  <img src={teamPhotos[slug]} alt={person.name} loading="lazy" />
                </div>
                <div className="team-row-body">
                  <h2>{person.name}</h2>
                  <p className="team-role">{person.role}</p>
                  <p className="team-row-bio">{person.bio}</p>
                  <ul className="tag-row">
                    {person.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <p className="team-row-years">
                    {person.years} {page.yearsLabel}
                  </p>
                  <Link to={`/team/${slug}`} className="btn btn-ghost">
                    {page.bookWith} {person.name.split(" ")[0]}
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </main>
  );
}
