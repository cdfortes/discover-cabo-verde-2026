import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useI18n } from "../i18n/I18nContext.jsx";
import { useEvents, useMatches } from "../useData.js";

const icon = L.divIcon({
  className: "cpv-pin",
  html: '<div style="width:18px;height:18px;border-radius:50%;background:#F7D116;border:3px solid #D52434;box-shadow:0 2px 6px rgba(0,0,0,.4)"></div>',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

export default function WatchMap() {
  const { t } = useI18n();
  const events = useEvents();
  const matches = useMatches();
  const mapEl = useRef(null);
  const mapRef = useRef(null);
  const layerRef = useRef(null);
  const [filter, setFilter] = useState("");

  // init map once
  useEffect(() => {
    if (mapRef.current || !mapEl.current) return;
    const map = L.map(mapEl.current, { scrollWheelZoom: false }).setView([28, -25], 3);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);
    layerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;
    return () => { map.remove(); mapRef.current = null; };
  }, []);

  // draw markers when data or filter changes
  useEffect(() => {
    const layer = layerRef.current;
    const map = mapRef.current;
    if (!layer || !map || !events) return;
    layer.clearLayers();

    const matchLabel = (id) => {
      const m = matches?.find((x) => x.id === id);
      return m ? `${m.home} vs ${m.away}` : "";
    };

    const shown = events.filter((e) => !filter || e.match_id === filter);
    shown.forEach((e) => {
      const img = e.image ? `<img class="p-img" src="${e.image}" alt="${e.title}" loading="lazy">` : "";
      const link = e.url ? `<br><a href="${e.url}" target="_blank" rel="noopener">More info ↗</a>` : "";
      L.marker([e.lat, e.lng], { icon })
        .bindPopup(
          `<div class="popup">${img}<b>${e.title}</b><div class="p-meta">${e.venue}<br>${e.city}<br><em>${matchLabel(e.match_id)}</em>${link}</div></div>`,
          { minWidth: 220 }
        )
        .addTo(layer);
    });

    if (shown.length) {
      const group = L.featureGroup(layer.getLayers());
      map.fitBounds(group.getBounds().pad(0.2));
    }
  }, [events, matches, filter]);

  const hasSample = events?.some((e) => e.sample);

  return (
    <>
      {hasSample && (
        <div className="sample-banner">
          ⚠️ This map currently shows <strong>sample events</strong>. Replace them with verified
          watch parties in <code>/public/data/events.json</code> before launch.
        </div>
      )}
      <div className="map-controls">
        <button className={`chip${filter === "" ? " active" : ""}`} onClick={() => setFilter("")}>
          {t("watch.all")}
        </button>
        {matches?.map((m) => (
          <button
            key={m.id}
            className={`chip${filter === m.id ? " active" : ""}`}
            onClick={() => setFilter(m.id)}
          >
            {m.away === "Cape Verde" ? m.home : m.away}
          </button>
        ))}
      </div>
      <div id="map" ref={mapEl} />
    </>
  );
}
