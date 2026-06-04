import { useI18n } from "../i18n/I18nContext.jsx";

export default function Facts() {
  const { t } = useI18n();
  return (
    <div className="facts">
      <div className="fact"><div className="big">1ª</div><p>{t("facts.f1")}</p></div>
      <div className="fact"><div className="big">~600k</div><p>{t("facts.f2")}</p></div>
      <div className="fact"><div className="big">10</div><p>{t("facts.f3")}</p></div>
      <div className="fact"><div className="big">{t("facts.f4n")}</div><p>{t("facts.f4")}</p></div>
    </div>
  );
}
