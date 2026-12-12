export function Faq({ items, openFirst = false }: { items: { q: string; a: string }[]; openFirst?: boolean }) {
  return (
    <div className="faq">
      {items.map((f, i) => (
        <details key={f.q} open={openFirst && i === 0}>
          <summary>
            <h3 style={{ font: "inherit", margin: 0, letterSpacing: "inherit" }}>{f.q}</h3>
            <span className="plus" aria-hidden="true" />
          </summary>
          <div className="answer"><p>{f.a}</p></div>
        </details>
      ))}
    </div>
  );
}
