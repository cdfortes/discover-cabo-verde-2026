import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useI18n } from "../i18n/I18nContext.jsx";

export default function Nav() {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <NavLink className="brand" to="/" onClick={close}>
          <span className="star">★</span><b>Discover Cabo Verde</b><small>2026</small>
        </NavLink>
        <button className="nav-toggle" aria-label="Menu" onClick={() => setOpen((o) => !o)}>☰</button>
        <nav className={`nav-links${open ? " open" : ""}`}>
          <NavLink to="/discover" onClick={close}>{t("nav.discover")}</NavLink>
          <NavLink to="/football" onClick={close}>{t("nav.football")}</NavLink>
          <NavLink to="/matches" onClick={close}>{t("nav.matches")}</NavLink>
          <NavLink to="/watch-parties" onClick={close}>{t("nav.watch")}</NavLink>
          <div className="lang-toggle">
            <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button>
            <button className={lang === "pt" ? "active" : ""} onClick={() => setLang("pt")}>PT</button>
          </div>
        </nav>
      </div>
    </header>
  );
}
