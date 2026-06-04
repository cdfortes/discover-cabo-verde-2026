import { useI18n } from "../i18n/I18nContext.jsx";
import { useMatches, fmtTime } from "../useData.js";

export default function MatchList() {
  const { t } = useI18n();
  const matches = useMatches();
  if (!matches) return <div className="matches" />;

  return (
    <div className="matches">
      {matches.map((m) => {
        const dt = new Date(m.kickoff_utc);
        const day = new Intl.DateTimeFormat("en-GB", { day: "2-digit", timeZone: m.venue_tz }).format(dt);
        const mon = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: m.venue_tz }).format(dt);
        const localT = m.kickoff_confirmed ? fmtTime(m.kickoff_utc, m.venue_tz) : t("matches.tbc");
        const cvT = m.kickoff_confirmed ? fmtTime(m.kickoff_utc, "Atlantic/Cape_Verde") : "—";
        return (
          <article className="match" key={m.id}>
            <div className="date"><b>{day}</b><small>{mon}</small></div>
            <div>
              <div className="vs">{m.home} <em>vs</em> {m.away}</div>
              <div className="meta">{m.stadium} · {m.city} · <span className="tag">Group {m.group}</span></div>
            </div>
            <div className="times">
              <span className="t"><b>{localT}</b> local</span>
              <span className="t">{cvT} · {t("matches.cvt")}</span>
            </div>
          </article>
        );
      })}
    </div>
  );
}
