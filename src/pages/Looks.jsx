import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Reveal from "../components/Reveal.jsx";
import "../styles/looks.css";

const money = (n) => new Intl.NumberFormat("en-US").format(n);

export default function Looks() {
  const { t } = useLang();
  const page = t.looks;
  usePageTitle(t.nav.looks);

  const duration = (mins) => {
    const hours = Math.floor(mins / 60);
    const rest = mins % 60;
    if (!hours) return `${mins} ${page.minuteShort}`;
    return rest ? `${hours} ${page.hourShort} ${rest} ${page.minuteShort}` : `${hours} ${page.hourShort}`;
  };

  const bands = page.looks.map((look, index) => {
    const services = page.services.filter((service) => look.services.includes(service.id));
    const minutes = services.reduce((sum, service) => sum + service.minutes, 0);
    const total = services.reduce((sum, service) => sum + service.price, 0);
    return { ...look, index, services, minutes, total };
  });

  return (
    <main id="main" className="looks">
      <div className="wrap">
        <header className="looks-head">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p className="looks-lead">{page.subtitle}</p>
        </header>

        {bands.map((band) => (
          <Reveal as="article" key={band.id} className="look-band">
            <div className="look-band__side">
              <p className="look-band__no" aria-hidden="true">
                {String(band.index + 1).padStart(2, "0")}
              </p>
              <h2>{band.name}</h2>
              <p className="look-band__tagline">{band.tagline}</p>
              <p className="look-band__caption">{band.caption}</p>
              <div className="look-band__palette" aria-hidden="true">
                {band.palette.map((color) => (
                  <i key={color} style={{ background: color }} />
                ))}
              </div>
            </div>

            <div className="look-band__body">
              <ul className="look-rows">
                {band.services.map((service) => (
                  <li key={service.id}>
                    <span className="look-row__name">{service.name}</span>
                    <span className="look-row__leader" aria-hidden="true" />
                    <span className="look-row__price">
                      {service.price} {t.common.currency}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="look-band__foot">
                <dl className="look-band__facts">
                  <div>
                    <dt>{page.durationLabel}</dt>
                    <dd>{duration(band.minutes)}</dd>
                  </div>
                  <div>
                    <dt>{page.totalLabel}</dt>
                    <dd>
                      {money(band.total)} {t.common.currency}
                    </dd>
                  </div>
                </dl>
                <Link
                  to="/contact"
                  className="look-band__cta"
                  state={{ look: band.name, services: band.services.map((service) => service.name), total: band.total, minutes: band.minutes }}
                >
                  {page.cta}
                </Link>
              </div>
            </div>
          </Reveal>
        ))}

        <p className="looks-note">{page.note}</p>
      </div>
    </main>
  );
}
