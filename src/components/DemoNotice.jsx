import { useLang } from "../hooks/useLang.jsx";
import { demo } from "../content/site.js";

export default function DemoNotice() {
  const { lang } = useLang();
  return <p className="demo-notice">{demo[lang]}</p>;
}
