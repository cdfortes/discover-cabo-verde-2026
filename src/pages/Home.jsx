import { Link } from "react-router-dom";
import { useI18n } from "../i18n/I18nContext.jsx";
import Countdown from "../components/Countdown.jsx";
import Facts from "../components/Facts.jsx";
import MatchList from "../components/MatchList.jsx";
import Mosaic from "../components/Mosaic.jsx";
import PhotoCards from "../components/PhotoCards.jsx";
import { islands, culture, toMosaic } from "../galleries.js";

const Wave = () => (
  <svg className="wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
    <path fill="currentColor" d="M0,40 C240,10 480,70 720,40 C960,10 1200,70 1440,40 L1440,60 L0,60 Z" />
  </svg>
);

export default function Home() {
  const { t } = useI18n();
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">{t("hero.eyebrow")}</p>
            <h1>
              <span className="line">{t("hero.l1")}</span>
              <span className="line">{t("hero.l2")}</span>
              <span className="line">{t("hero.l3")}</span>
            </h1>
            <p className="lead">{t("hero.lead")}</p>
            <div className="hero-cta">
              <Link className="btn btn-gold" to="/discover">{t("hero.cta1")}</Link>
              <Link className="btn btn-ghost" to="/watch-parties">{t("hero.cta2")}</Link>
            </div>
          </div>
          <Countdown />
        </div>

        <div className="wrap" style={{ marginTop: "2.5rem" }}>
          <div className="hero-photo">
            <img src="/assets/images/hero.png" alt="Cabo Verde" />
            <div className="cap">{t("hero.cap")}</div>
          </div>
        </div>
      </section>

      <Wave />

      <section className="block" style={{ background: "var(--blue-deep)" }}>
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t("facts.title")}</p>
            <h2>{t("facts.sub")}</h2>
          </div>
          <Facts />
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t("islands.title")}</p>
            <h2>{t("islands.sub")}</h2>
          </div>
          <Mosaic items={toMosaic(islands)} />
        </div>
      </section>

      <section className="block" style={{ background: "var(--blue-deep)" }}>
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t("culture.title")}</p>
            <h2>{t("culture.sub")}</h2>
          </div>
          <PhotoCards items={culture} />
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t("matches.title")}</p>
            <h2>{t("matches.sub")}</h2>
          </div>
          <MatchList />
        </div>
      </section>
    </>
  );
}
