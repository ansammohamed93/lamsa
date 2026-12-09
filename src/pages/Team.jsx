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
    <main id="main" className="roster">
      <div className="wrap">
        <header className="roster-head">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p className="roster-lead">{page.subtitle}</p>
        </header>

        {page.items.map((person, index) => {
          const slug = teamSlugs[index];
          return (
            <Reveal as="article" key={slug} className="roster-row" delay={index * 70}>
              <Link to={"/team/" + slug} className="roster-row__photo" aria-label={person.name}>
                <img src={teamPhotos[slug]} alt={person.name} loading="lazy" />
              </Link>
              <div className="roster-row__body">
                <h2>
                  <Link to={"/team/" + slug}>{person.name}</Link>
                </h2>
                <p className="roster-row__role">{person.role}</p>
                <p className="roster-row__bio">{person.bio}</p>
                <p className="roster-row__tags">{person.tags.join(" · ")}</p>
                <div className="roster-row__foot">
                  <span className="roster-row__years">
                    {person.years} {page.yearsLabel}
                  </span>
                  <Link to="/contact" className="roster-row__cta">
                    {page.bookWith} {person.name.split(" ")[0]}
                  </Link>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </main>
  );
}
