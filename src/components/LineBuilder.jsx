import { useState } from "react";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";

export default function LineBuilder() {
  const { t } = useLang();
  const [picked, setPicked] = useState([]);
  const items = t.services.items;
  const chosen = items.filter((item) => picked.includes(item.name));
  const minutes = chosen.reduce((sum, item) => sum + item.minutes, 0);
  const total = chosen.reduce((sum, item) => sum + item.price, 0);

  const toggle = (name) =>
    setPicked((list) => (list.includes(name) ? list.filter((n) => n !== name) : [...list, name]));

  const message = [
    `${t.line.subject}`,
    chosen.map((item) => `- ${item.name}`).join("\n"),
    `${t.line.minutes} ${minutes} ${t.common.minute}`,
    `${t.line.total} ${total} ${t.common.currency}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="line">
      <p className="line__hint">{t.line.hint}</p>
      <div className="line__pills">
        {items.map((item) => (
          <button
            key={item.name}
            type="button"
            className={picked.includes(item.name) ? "line__pill is-on" : "line__pill"}
            aria-pressed={picked.includes(item.name)}
            onClick={() => toggle(item.name)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <p className="line__out" dir="auto">
        {chosen.length ? chosen.map((item) => item.name).join(" · ") : t.line.empty}
      </p>
      <dl className="line__facts">
        <div>
          <dt>{t.line.minutes}</dt>
          <dd>
            {minutes} {t.common.minute}
          </dd>
        </div>
        <div>
          <dt>{t.line.total}</dt>
          <dd>
            {total} {t.common.currency}
          </dd>
        </div>
      </dl>
      <a
        className={chosen.length ? "line__cta" : "line__cta is-off"}
        href={chosen.length ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}` : undefined}
        target="_blank"
        rel="noopener noreferrer"
        aria-disabled={chosen.length ? undefined : "true"}
      >
        {t.line.cta}
      </a>
    </div>
  );
}
