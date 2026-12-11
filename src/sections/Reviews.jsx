import Reveal from "../motion/Reveal.jsx";
import SectionHead from "../components/SectionHead.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/reviews.css";

export default function Reviews() {
  const { t } = useLang();
  const r = t.reviews;

  return (
    <section className="reviews section" id="reviews">
      <div className="container">
        <SectionHead eyebrow={r.eyebrow} title={r.title} />
        <ul className="reviews__list">
          {r.items.map((item, i) => (
            <Reveal as="li" key={item.name} className="reviews__item" delay={i * 80}>
              <blockquote className="reviews__quote">{item.quote}</blockquote>
              <p className="reviews__by">
                <span className="reviews__name">{item.name}</span>
                <span className="reviews__service">{item.service}</span>
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
