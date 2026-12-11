import Reveal from "../motion/Reveal.jsx";
import Parallax from "../motion/Parallax.jsx";
import { SCENES, TEAM } from "../content/photos.js";
import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/page-studio.css";

export default function Studio() {
  const { t, isAr } = useLang();
  const p = t.studioPage;
  usePageTitle(`${p.title} · ${t.common.name}`);

  return (
    <div className="page page--studio">
      <div className="container">
        <header className="page__head">
          <p className="eyebrow">{p.eyebrow}</p>
          <h1 className="page__title">{p.title}</h1>
          <p className="page__text">{p.text}</p>
        </header>
      </div>

      <Parallax className="studio__band" shift={-60}>
        <img src={SCENES.interior} alt="" loading="eager" decoding="async" />
      </Parallax>

      <div className="container">
        <section className="studio__space">
          <Reveal>
            <h2>{p.spaceTitle}</h2>
            <p>{(isAr ? site.hours.ar : site.hours.en).join(" · ")}</p>
            <p>{isAr ? site.area.ar : site.area.en}</p>
          </Reveal>
          <Parallax className="studio__small" shift={40}>
            <img src={SCENES.interiorDark} alt="" loading="lazy" decoding="async" />
          </Parallax>
        </section>

        <section className="studio__team">
          <h2>{p.teamTitle}</h2>
          <ul>
            {t.team.members.map((member, i) => (
              <Reveal as="li" key={member.name} delay={i * 80}>
                <img src={TEAM[i]} alt={member.name} loading="lazy" decoding="async" />
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </Reveal>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
