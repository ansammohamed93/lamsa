import { Link } from "react-router-dom";
import { useRef } from "react";
import { useLang } from "../hooks/useLang.jsx";
import { useTheme } from "../hooks/useTheme.jsx";
import HeroStage from "./HeroStage.jsx";
import "../styles/hero.css";

// The home hero: the face is drawn in light on the stage as the page scrolls and
// the copy holds the inline-start side of the frame. The words are the site's own.
export default function Hero() {
  const { t, lang } = useLang();
  const { isDark } = useTheme();
  const h = t.hero;
  const sectionRef = useRef(null);

  return (
    <section className="hero" ref={sectionRef}>
      <div className="hero__sticky">
        <HeroStage sectionRef={sectionRef} dark={isDark} mirror={lang === "ar"} />

        <div className="hero__copy">
          <div className="wrap hero__copy-in">
            <h1 className="hero__title">
              {h.title}{" "}
              <em className="hero__accent">{h.titleAccent}</em>
            </h1>

            <p className="hero__text">{h.text}</p>

            <div className="hero__actions">
              <Link to="/contact" className="btn">
                {h.primaryCta}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
