import { useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Reveal from "../components/Reveal.jsx";
import "../styles/pages.css";

const slugify = (name) => name.trim().replace(/\s+/g, "-");

export default function Services() {
  const { t } = useLang();
  const page = t.services;
  const [group, setGroup] = useState("all");
  usePageTitle(`${t.nav.services} | ${t.meta.title.split("|")[0].trim()}`);

  const items = page.items.filter((item) => group === "all" || item.group === group);
  const tabs = [{ id: "all", label: page.allLabel }].concat(page.groups.map((g) => ({ id: g.id, label: g.label })));

  return (
    <main id="main" className="page">
      <div className="wrap">
        <header className="page-head">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p className="page-lead">{page.subtitle}</p>
        </header>

        <div className="filter-row">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`chip ${group === tab.id ? "is-on" : ""}`}
              onClick={() => setGroup(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <ul className="price-list">
          {items.map((item, i) => (
            <Reveal as="li" key={item.name} delay={Math.min(i, 6) * 40} className="price-row">
              <Link to={`/services/${slugify(item.name)}`}>
                <span className="price-name">{item.name}</span>
                <span className="price-note">{item.note}</span>
                <span className="price-meta">
                  <b>{item.price}</b> {t.common.currency}
                  <i>
                    {item.minutes} {t.common.minute}
                  </i>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>

        <p className="price-foot">{page.priceNote}</p>
      </div>
    </main>
  );
}
