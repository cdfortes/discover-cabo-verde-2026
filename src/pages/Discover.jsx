import { Link } from "react-router-dom";
import { useI18n } from "../i18n/I18nContext.jsx";
import Mosaic from "../components/Mosaic.jsx";
import PhotoCards from "../components/PhotoCards.jsx";
import { islands, culture, toMosaic } from "../galleries.js";

export default function Discover() {
  const { t } = useI18n();
  return (
    <>
      <section className="block">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">The islands</p>
            <h2>Discover Cabo Verde</h2>
          </div>
          <div className="prose">
            <p className="pull">Ten volcanic islands scattered across the Atlantic, about 600 km off the coast of West Africa — and one of the warmest cultures you'll ever meet.</p>
            <h3>Where it is</h3>
            <p>Cabo Verde (Cape Verde) is an archipelago in the central Atlantic Ocean, west of Senegal. Uninhabited until the 15th century, it became a crossroads of Atlantic trade — and from that meeting of peoples grew a culture entirely its own.</p>
            <h3>Language</h3>
            <p>Portuguese is the official language, but the heart of the country beats in <strong>Kriolu</strong> (Cape Verdean Creole) — spoken everywhere, sung in every song.</p>
            <h3>Morabeza</h3>
            <p className="pull">There's no perfect translation. Morabeza is warmth, welcome, generosity and ease — the feeling that, here, you are already among friends.</p>
          </div>
        </div>
      </section>

      <section className="block" style={{ background: "var(--blue-deep)" }}>
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t("islands.title")}</p>
            <h2>{t("islands.sub")}</h2>
          </div>
          <Mosaic items={toMosaic(islands)} />
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t("culture.title")}</p>
            <h2>{t("culture.sub")}</h2>
          </div>
          <PhotoCards items={culture} />
          <p style={{ marginTop: "2rem" }}>
            <Link className="btn btn-gold" to="/watch-parties">{t("hero.cta2")}</Link>
          </p>
        </div>
      </section>
    </>
  );
}
