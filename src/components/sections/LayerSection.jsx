/** One panel of the cloud model: what I do today, and the Azure equivalent. */
export default function LayerSection({ layer }) {
  const { id, focus, eyebrow, title, lede, today, azure } = layer;
  return (
    <section className="layer" id={id} data-focus={focus} data-nav="layers">
      <div className="wrap">
        <div className="panel">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          <p className="lede">{lede}</p>
          <div className="map">
            <div className="cell">
              <span className="k">Hands-on today</span>
              <ul>
                {today.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="arrow" aria-hidden="true">
              →
            </div>
            <div className="cell az">
              <span className="k">Azure focus</span>
              <ul>
                {azure.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
