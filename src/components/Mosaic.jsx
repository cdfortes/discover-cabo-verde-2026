import { useState } from "react";

// items: [{ src, caption }]
export default function Mosaic({ items }) {
  const [zoom, setZoom] = useState(null);
  return (
    <>
      <div className="mosaic">
        {items.map((it) => (
          <figure key={it.src} onClick={() => setZoom(it.src)} style={{ cursor: "zoom-in" }}>
            <img src={it.src} alt={it.caption} loading="lazy" />
            <figcaption>{it.caption}</figcaption>
          </figure>
        ))}
      </div>
      {zoom && (
        <div className="lightbox" onClick={() => setZoom(null)}>
          <img src={zoom} alt="" />
        </div>
      )}
    </>
  );
}
