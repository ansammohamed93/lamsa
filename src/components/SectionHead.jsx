import { Link } from "react-router-dom";
import Reveal from "../motion/Reveal.jsx";

// عنوان سكشن: أيبرو، سطر كبير، سطر صغير، ولينك اختياري.
export default function SectionHead({ eyebrow, title, text, more, to, align = "start", className = "" }) {
  return (
    <Reveal className={`shead shead--${align} ${className}`.trim()}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="shead__title">{title}</h2>
      {text && <p className="shead__text">{text}</p>}
      {more && to && (
        <Link className="morelink" to={to}>
          <span>{more}</span>
          <i />
        </Link>
      )}
    </Reveal>
  );
}
