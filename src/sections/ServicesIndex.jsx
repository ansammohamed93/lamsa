import { Link } from "react-router-dom";
import Reveal from "../motion/Reveal.jsx";
import Parallax from "../motion/Parallax.jsx";
import SectionHead from "../components/SectionHead.jsx";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/services-index.css";

const GROUP_PHOTO = {
  hair: SCENES.hair,
  makeup: SCENES.makeup,
  nails: SCENES.nails,
  skin: SCENES.skin,
};

// أول سكشن تحت الناف بار: اللي الأتيليه بيبيعه، بسعره.
export default function ServicesIndex() {
  const { t, isAr } = useLang();
  const s = t.services;

  const cheapest = (id) => Math.min(...t.catalogue.filter((item) => item.group === id).map((item) => item.price));

  return (
    <section className="svc section" id="services">
      <div className="container">
        <SectionHead eyebrow={s.eyebrow} title={s.title} text={s.text} />

        <ul className="svc__list">
          {s.groups.map((group, i) => (
            <li key={group.id}>
              <Reveal delay={i * 70}>
                <Link className="svc__row" to="/services">
                  <Parallax className="svc__thumb" shift={26}>
                    <img src={GROUP_PHOTO[group.id]} alt="" loading="lazy" decoding="async" />
                  </Parallax>
                  <div className="svc__body">
                    <h3 className="svc__name">{group.label}</h3>
                    <p className="svc__line">{group.line}</p>
                  </div>
                  <p className="svc__price">
                    <span className="svc__from">{t.common.from}</span>
                    <span className="svc__num">{cheapest(group.id)}</span>
                    <span className="svc__cur">{t.common.currency}</span>
                  </p>
                  <span className="svc__arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d={isAr ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
                    </svg>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="svc__more">
          <Link className="morelink" to="/services">
            <span>{s.more}</span>
            <i />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
