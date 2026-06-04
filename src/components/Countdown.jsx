import { useEffect, useState } from "react";
import { useI18n } from "../i18n/I18nContext.jsx";
import { useMatches, nextMatch } from "../useData.js";

export default function Countdown() {
  const { t } = useI18n();
  const matches = useMatches();
  const [, tick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => tick((n) => n + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const m = nextMatch(matches);

  let body;
  if (!matches) {
    body = <div className="cd-match">…</div>;
  } else if (!m) {
    const allDone = matches.every((x) => new Date(x.kickoff_utc).getTime() < Date.now() - 2 * 3600e3);
    body = <div className="cd-match">{t(allDone ? "cd.done" : "cd.live")}</div>;
  } else {
    const diff = new Date(m.kickoff_utc).getTime() - Date.now();
    const d = Math.max(0, Math.floor(diff / 864e5));
    const h = Math.max(0, Math.floor((diff % 864e5) / 36e5));
    const mn = Math.max(0, Math.floor((diff % 36e5) / 6e4));
    const s = Math.max(0, Math.floor((diff % 6e4) / 1e3));
    const pad = (n) => String(n).padStart(2, "0");
    body = (
      <>
        <div className="cd-match">{m.home} <span>vs</span> {m.away}</div>
        <div className="cd-clock">
          <div className="cd-unit"><b>{pad(d)}</b><small>{t("cd.days")}</small></div>
          <div className="cd-unit"><b>{pad(h)}</b><small>{t("cd.hours")}</small></div>
          <div className="cd-unit"><b>{pad(mn)}</b><small>{t("cd.mins")}</small></div>
          <div className="cd-unit"><b>{pad(s)}</b><small>{t("cd.secs")}</small></div>
        </div>
      </>
    );
  }

  return (
    <aside className="countdown">
      <div className="cd-label">{t("cd.label")}</div>
      {body}
      <div className="cd-foot">{t("cd.foot")}</div>
    </aside>
  );
}
