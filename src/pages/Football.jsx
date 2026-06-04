import { Link } from "react-router-dom";
import { useI18n } from "../i18n/I18nContext.jsx";

export default function Football() {
  const { t } = useI18n();
  return (
    <section className="block">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">The Blue Sharks</p>
          <h2>Cabo Verde at the World Cup</h2>
        </div>
        <div className="prose">
          <p className="pull">On 13 October 2025, a nation of around 600,000 people booked its place at football's biggest stage for the first time.</p>
          <h3>The historic qualification</h3>
          <p>Cabo Verde topped their African qualifying group, sealing a maiden World Cup berth with a decisive home win in front of a packed Estádio Nacional in Praia. For one of the smallest nations ever to reach the finals, it was the result of years of patient building.</p>
          <h3>The national team</h3>
          <p>Known as the <strong>Tubarões Azuis</strong> — the Blue Sharks — the side is led by <strong>Pedro "Bubista" Leitão Brito</strong>, and draws heavily on the diaspora, with players raised across Europe choosing to represent the islands of their family.</p>
          <h3>Group H</h3>
          <p>Cabo Verde share Group H with <strong>Spain</strong>, <strong>Uruguay</strong> and <strong>Saudi Arabia</strong> — all three group matches played in the United States.</p>
          <p style={{ marginTop: "1.5rem" }}>
            <Link className="btn btn-gold" to="/matches">{t("nav.matches")}</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
