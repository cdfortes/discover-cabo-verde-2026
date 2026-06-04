// items: [{ src, title, text }]
export default function PhotoCards({ items }) {
  return (
    <div className="cards">
      {items.map((it) => (
        <article className="pcard" key={it.src}>
          <img src={it.src} alt={it.title} loading="lazy" />
          <div className="body">
            <h4>{it.title}</h4>
            <p>{it.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
