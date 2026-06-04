import { Link } from "react-router-dom";
import { useI18n } from "../i18n/I18nContext.jsx";
import { AUTHOR_NAME, AUTHOR_URL } from "../config.js";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link className="brand" to="/"><span className="star">★</span><b>Discover Cabo Verde</b><small>2026</small></Link>
            <p style={{ color: "var(--text-dim)", marginTop: ".8rem" }}>{t("footer.tagline")}</p>
          </div>
          <div>
            <h4>{t("footer.explore")}</h4>
            <Link to="/discover">{t("nav.discover")}</Link>
            <Link to="/football">{t("nav.football")}</Link>
            <Link to="/matches">{t("nav.matches")}</Link>
            <Link to="/watch-parties">{t("nav.watch")}</Link>
          </div>
          <div>
            <h4>{t("footer.about")}</h4>
            <Link to="/watch-parties">{t("watch.add")}</Link>
          </div>
        </div>
        <p className="disclaimer">{t("footer.disclaimer")}</p>
        <p className="made-by">
          {t("footer.madeby")} <span className="heart">♥</span>{" "}
          <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer">{AUTHOR_NAME}</a>
        </p>
      </div>
    </footer>
  );
}
