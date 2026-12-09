import { useLang } from "../hooks/useLang.jsx";
import Contacts from "./Contacts.jsx";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <p className="footer__name">{t.common.brand}</p>
          <p className="footer__suffix">{t.common.suffix}</p>
        </div>
        <p className="footer__about">{t.footer.about}</p>
        <div className="footer__side">
          <p className="footer__city">{t.common.city}</p>
          <Contacts tone="onink" />
        </div>
      </div>
      <div className="container footer__bottom">
        <span>
          © {new Date().getFullYear()} {t.common.brand}. {t.footer.rights}
        </span>
        <span className="footer__credit">Designed and developed by Ansam Mohamed</span>
      </div>
    </footer>
  );
}
