import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { useTheme } from "../hooks/useTheme.jsx";
import { useScrolled } from "../hooks/useScrolled.js";
import { site } from "../content/site.js";

const routes = [
  ["home", "/"],
  ["services", "/services"],
  ["looks", "/looks"],
  ["studio", "/studio"],
  ["team", "/team"],
  ["contact", "/contact"],
];

export default function Header() {
  const { t, lang, toggle } = useLang();
  const { isDark, toggle: toggleTheme } = useTheme();
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("scroll", close, { passive: true });
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("scroll", close);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? "is-tight" : ""}`}>
      <div className="wrap header-inner">
        <Link to="/" className="brand">
          <span className="brand-name">{site.name[lang]}</span>
          <span className="brand-tag">{site.tagline[lang]}</span>
        </Link>

        <nav className="header-nav" aria-label={t.common.menu}>
          {routes.map(([key, to]) => (
            <NavLink key={key} to={to} end={to === "/"} className="nav-link">
              {t.nav[key]}
            </NavLink>
          ))}
        </nav>

        <div className="header-tools">
          <button className="icon-btn" onClick={toggleTheme} aria-label={isDark ? t.common.themeToLight : t.common.themeToDark}>
            {isDark ? (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
              </svg>
            )}
          </button>
          <button className="lang-btn" onClick={toggle} aria-label={t.common.langLabel}>
            {lang === "ar" ? "EN" : "ع"}
          </button>
          <Link to="/contact" className="btn header-cta">
            {t.common.bookNow}
          </Link>
          <button
            className="menu-btn"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={t.common.menu}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`drawer ${open ? "is-open" : ""}`}>
        <nav className="drawer-nav">
          {routes.map(([key, to]) => (
            <NavLink key={key} to={to} end={to === "/"} className="drawer-link">
              {t.nav[key]}
            </NavLink>
          ))}
        </nav>
        <Link to="/contact" className="btn drawer-cta">
          {t.common.book}
        </Link>
      </div>
      {open && <button className="drawer-scrim" onClick={() => setOpen(false)} aria-label={t.common.menu} />}
    </header>
  );
}
