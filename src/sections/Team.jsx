import Reveal from "../motion/Reveal.jsx";
import SectionHead from "../components/SectionHead.jsx";
import { TEAM } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/team.css";

export default function Team() {
  const { t } = useLang();
  const tm = t.team;

  return (
    <section className="team section" id="team">
      <div className="container">
        <SectionHead eyebrow={tm.eyebrow} title={tm.title} text={tm.text} />

        <ul className="team__grid">
          {tm.members.map((member, i) => (
            <li key={member.name}>
              <Reveal delay={i * 90} className="team__card">
                <figure className="team__frame">
                  <img src={TEAM[i]} alt={member.name} loading="lazy" decoding="async" />
                </figure>
                <h3 className="team__name">{member.name}</h3>
                <p className="team__role">{member.role}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
