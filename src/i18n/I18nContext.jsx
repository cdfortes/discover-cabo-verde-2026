import { createContext, useContext, useEffect, useState, useCallback } from "react";
import en from "./en.json";
import pt from "./pt.json";

const DICTS = { en, pt };
const I18nContext = createContext(null);

function detectLang() {
  const saved = localStorage.getItem("lang");
  if (saved && DICTS[saved]) return saved;
  const browser = (navigator.language || "en").slice(0, 2);
  return browser === "pt" ? "pt" : "en";
}

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(detectLang);

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useCallback((key) => DICTS[lang][key] ?? key, [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
