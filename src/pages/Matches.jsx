import { useI18n } from "../i18n/I18nContext.jsx";
import MatchList from "../components/MatchList.jsx";

export default function Matches() {
  const { t } = useI18n();
  return (
    <section className="block">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{t("hero.eyebrow")}</p>
          <h2>{t("matches.title")}</h2>
          <p>{t("matches.sub")}</p>
        </div>
        <MatchList />
      </div>
    </section>
  );
}
