import { createContext, useContext, useEffect, useMemo, useState } from "react";
import * as ar from "../content/ar/index.js";
import * as en from "../content/en/index.js";

const LangContext = createContext(null);
const STORE_KEY = "lamsa:lang";

export function LangProvider({ children }) {
  const [pageTitle, setPageTitle] = useState(null);
  const [lang, setLang] = useState(() => {
    if (typeof window === "undefined") return "ar";
    return window.localStorage.getItem(STORE_KEY) || "ar";
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    window.localStorage.setItem(STORE_KEY, lang);
  }, [lang]);

  useEffect(() => {
    const base = (lang === "ar" ? ar : en).meta.title;
    document.title = pageTitle ? `${pageTitle} | ${base}` : base;
  }, [lang, pageTitle]);

  const value = useMemo(
    () => ({
      lang,
      isAr: lang === "ar",
      t: lang === "ar" ? ar : en,
      setPageTitle,
      toggle: () => setLang((l) => (l === "ar" ? "en" : "ar")),
    }),
    [lang]
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
