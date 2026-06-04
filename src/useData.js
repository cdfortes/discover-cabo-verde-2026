import { useEffect, useState } from "react";

export function useJson(url) {
  const [data, setData] = useState(null);
  useEffect(() => {
    let alive = true;
    fetch(url)
      .then((r) => r.json())
      .then((d) => alive && setData(d))
      .catch((e) => console.error("fetch failed", url, e));
    return () => { alive = false; };
  }, [url]);
  return data;
}

export const useMatches = () => useJson("/data/matches.json");
export const useEvents = () => useJson("/data/events.json");

export function fmtTime(iso, tz) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short", day: "2-digit", month: "short",
    hour: "2-digit", minute: "2-digit", timeZone: tz,
  }).format(new Date(iso));
}

export function nextMatch(matches) {
  if (!matches) return null;
  const now = Date.now();
  return matches.find((m) => new Date(m.kickoff_utc).getTime() > now) || null;
}
