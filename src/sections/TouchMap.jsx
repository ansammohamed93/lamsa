import { useEffect, useRef, useState } from "react";
import { SCENES } from "../content/photos.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/touch.css";

// خريطة اللمسة: سحب بالإصبع على الصورة بيكشف نقطة ونقطة، ولكل نقطة خدمة ووقتها.
export default function TouchMap() {
  const { t } = useLang();
  const c = t.touch;
  const stageRef = useRef(null);
  const [m, setM] = useState(0.06);
  const [touched, setTouched] = useState(false);
  const raf = useRef(0);
  const interacted = useRef(false);

  // أول ما السكشن يبان، الحركة بتشرح نفسها مرة واحدة.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setM(1);
      return;
    }
    let start = 0;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || interacted.current) return;
          io.disconnect();
          start = performance.now();
          const run = (now) => {
            if (interacted.current) return;
            const k = Math.min(1, (now - start) / 1800);
            setM(0.06 + k * 0.94);
            if (k < 1) raf.current = requestAnimationFrame(run);
            else setTimeout(() => { if (!interacted.current) setM(0.06); }, 900);
          };
          raf.current = requestAnimationFrame(run);
        });
      },
      { threshold: 0.45 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, []);

  const track = (clientX) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => setM(next));
  };

  const onPointer = (e) => {
    interacted.current = true;
    cancelAnimationFrame(raf.current);
    if (!touched) setTouched(true);
    track(e.clientX);
  };

  return (
    <section className="touch section" style={{ "--m": m.toFixed(3) }}>
      <div className="container touch__inner">
        <div className="touch__copy">
          <p className="eyebrow">{c.eyebrow}</p>
          <h2 className="touch__title">{c.title}</h2>
          <p className="touch__text">{c.text}</p>

          <ol className="touch__list">
            {c.points.map((p, i) => (
              <li
                className="touch__item"
                key={p.label}
                style={{ "--t": (i * 0.9) / c.points.length }}
              >
                <span className="touch__item-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="touch__item-label">{p.label}</span>
                <span className="touch__item-service">{p.service}</span>
                <span className="touch__item-time">{p.minutes} {t.common.min}</span>
              </li>
            ))}
          </ol>
        </div>

        <div
          className="touch__stage"
          ref={stageRef}
          onPointerDown={onPointer}
          onPointerMove={(e) => { if (e.pointerType === "mouse" || e.buttons) onPointer(e); }}
          onTouchStart={(e) => onPointer({ clientX: e.touches[0].clientX })}
          onTouchMove={(e) => onPointer({ clientX: e.touches[0].clientX })}
        >
          <img className="touch__photo" src={SCENES.touch} alt="" loading="lazy" decoding="async" />

          <svg className="touch__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {c.points.map((p, i) => {
              const side = p.x >= 22 ? -1 : 1;
              return (
                <line
                  key={p.label}
                  x1={p.x}
                  y1={p.y}
                  x2={p.x + side * 13}
                  y2={p.y - 3}
                  style={{ "--t": (i * 0.9) / c.points.length }}
                />
              );
            })}
          </svg>

          {c.points.map((p, i) => (
            <span
              className="touch__dot"
              key={`d-${p.label}`}
              style={{ left: `${p.x}%`, top: `${p.y}%`, "--t": (i * 0.9) / c.points.length }}
            />
          ))}

          {c.points.map((p, i) => (
            <span
              className={`touch__tag ${p.x >= 22 ? "is-start" : "is-end"}`}
              key={`t-${p.label}`}
              style={{ left: `${p.x}%`, top: `${p.y}%`, "--t": (i * 0.9) / c.points.length }}
            >
              {p.label}
            </span>
          ))}

          <span className={`touch__hint ${touched ? "is-gone" : ""}`}>
            <i />
            {c.hint}
          </span>
        </div>
      </div>
    </section>
  );
}
