import { useI18n } from "../i18n/I18nContext.jsx";
import WatchMap from "../components/WatchMap.jsx";

// Replace with your Google Form embed URL (Send → < > → copy src)
const FORM_EMBED_URL = "";

export default function WatchParties() {
  const { t } = useI18n();
  return (
    <section className="block">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{t("nav.watch")}</p>
          <h2>{t("watch.title")}</h2>
          <p>{t("watch.sub")}</p>
        </div>

        <WatchMap />

        <div style={{ marginTop: "3rem" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", marginBottom: ".6rem" }}>
            {t("watch.add")}
          </h3>
          <p className="form-note">{t("watch.form")}</p>
          <div className="form-embed">
            <iframe title="Submit a watch party" src={FORM_EMBED_URL || "about:blank"} loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
