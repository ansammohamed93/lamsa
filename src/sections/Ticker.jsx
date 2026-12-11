import Marquee from "../motion/Marquee.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/ticker.css";

export default function Ticker() {
  const { t } = useLang();
  return (
    <div className="ticker" aria-hidden="false">
      <Marquee items={t.ticker} speed={44} />
    </div>
  );
}
