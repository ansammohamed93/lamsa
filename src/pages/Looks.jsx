import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/looks.css";

const money = (n) => new Intl.NumberFormat("en-US").format(n);

export default function Looks() {
  const { t, lang } = useLang();
  const page = t.looks;
  const [lookId, setLookId] = useState(page.looks[0].id);
  const [picked, setPicked] = useState(() => new Set(page.looks[0].services));
  usePageTitle(t.nav.looks);

  const look = page.looks.find((l) => l.id === lookId);
  const isCustom = useMemo(() => {
    const preset = [...look.services].sort().join();
    const current = [...picked].sort().join();
    return preset !== current;
  }, [look, picked]);

  const chosen = page.services.filter((s) => picked.has(s.id));
  const total = chosen.reduce((sum, s) => sum + s.price, 0);
  const minutes = chosen.reduce((sum, s) => sum + s.minutes, 0);

  const duration = (mins) => {
    if (mins < 60) return `${mins} ${page.minuteShort}`;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return m ? `${h} ${page.hourShort} ${m} ${page.minuteShort}` : `${h} ${page.hourShort}`;
  };

  const pickLook = (id) => {
    const next = page.looks.find((l) => l.id === id);
    setLookId(id);
    setPicked(new Set(next.services));
  };

  const toggle = (id) => {
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <main id="main" className="page">
      <div className="wrap">
        <header className="page-head">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p className="page-lead">{page.subtitle}</p>
        </header>

        <section className="look-picker">
          <p className="builder-label">{page.lookLabel}</p>
          <div className="look-cards">
            {page.looks.map((l) => (
              <button
                key={l.id}
                className={`look-card ${l.id === lookId ? "is-on" : ""}`}
                onClick={() => pickLook(l.id)}
                aria-pressed={l.id === lookId}
              >
                <span className="look-swatches">
                  {l.palette.map((c) => (
                    <i key={c} style={{ background: c }} />
                  ))}
                </span>
                <span className="look-name">{l.name}</span>
                <span className="look-tagline">{l.tagline}</span>
              </button>
            ))}
          </div>
          <p className="look-caption">{look.caption}</p>
        </section>

        <section className="builder">
          <div className="builder-services">
            <div className="builder-head">
              <h2>{page.servicesTitle}</h2>
              {isCustom && <span className="builder-badge">{page.customBadge}</span>}
            </div>
            {page.groups && (
              <div className="builder-groups">
                {Object.entries(page.groups).map(([key, label]) => {
                  const rows = page.services.filter((s) => s.group === key);
                  if (!rows.length) return null;
                  return (
                    <div key={key} className="builder-group">
                      <p className="builder-group-label">{label}</p>
                      <ul>
                        {rows.map((s) => (
                          <li key={s.id}>
                            <label className={`svc ${picked.has(s.id) ? "is-picked" : ""}`}>
                              <input
                                type="checkbox"
                                checked={picked.has(s.id)}
                                onChange={() => toggle(s.id)}
                              />
                              <span className="svc-name">{s.name}</span>
                              <span className="svc-meta">
                                {s.minutes} {page.minuteShort}
                                <b>
                                  {s.price} {t.common.currency}
                                </b>
                              </span>
                            </label>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            )}
            <p className="builder-hint">{page.hint}</p>
          </div>

          <aside className="builder-summary">
            <h2>{page.summaryTitle}</h2>
            {chosen.length === 0 ? (
              <>
                <p className="summary-empty">{page.empty}</p>
                <p className="summary-hint">{page.emptyHint}</p>
              </>
            ) : (
              <ul className="summary-list">
                {chosen.map((s) => (
                  <li key={s.id}>
                    <span>{s.name}</span>
                    <span>
                      {s.price} {t.common.currency}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <dl className="summary-facts">
              <div>
                <dt>{page.countLabel}</dt>
                <dd>{chosen.length}</dd>
              </div>
              <div>
                <dt>{page.durationLabel}</dt>
                <dd>{duration(minutes)}</dd>
              </div>
              <div className="summary-total">
                <dt>{page.totalLabel}</dt>
                <dd>
                  {money(total)} {t.common.currency}
                </dd>
              </div>
            </dl>
            <Link
              to="/contact"
              state={{ look: look.name, services: chosen.map((s) => s.name), total, minutes }}
              className={`btn summary-cta ${chosen.length ? "" : "is-off"}`}
              aria-disabled={chosen.length === 0}
              onClick={(e) => {
                if (!chosen.length) e.preventDefault();
              }}
            >
              {chosen.length ? page.cta : page.ctaDisabled}
            </Link>
            <p className="summary-note">{page.note}</p>
          </aside>
        </section>
      </div>
    </main>
  );
}
