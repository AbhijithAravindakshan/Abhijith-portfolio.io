import { useRef } from "react";
import { milestones } from "../../data/journey";
import { useJourneyProgress } from "../../hooks/useJourneyProgress";

const N = milestones.length;

/** Scroll-driven career timeline. The 3D road in the scene follows the same progress. */
export default function Journey() {
  const ref = useRef(null);
  const { p, fi, idx, goTo } = useJourneyProgress(ref, N);

  const i0 = Math.floor(fi);
  const i1 = Math.min(N - 1, i0 + 1);
  const year = Math.floor(
    milestones[i0].year +
      (milestones[i1].year - milestones[i0].year) * (fi - i0),
  );

  return (
    <section
      className="journey"
      id="journey"
      data-focus="5"
      data-nav="journey"
      aria-label="Career journey"
      ref={ref}
    >
      <div className="jstick">
        <div className="wrap jwrap">
          <div className="jtop">
            <p className="eyebrow">The path so far</p>
            <div className="jyear" aria-hidden="true">
              {year}
            </div>
          </div>

          <div className="jcards">
            {milestones.map((m, i) => (
              <article
                key={m.title}
                className={`ms${i === idx ? " on" : ""}${m.next ? " next" : ""}`}
                data-i={i}
              >
                <p className="ms-meta">
                  <span className="ty">{m.type}</span>
                  <span>{m.dates}</span>
                </p>
                <h3>{m.title}</h3>
                <p className="where">{m.where}</p>
                <ul>
                  {m.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {m.next && (
                  <p className="ms-cta">
                    <a className="btn primary" href="#contact">
                      Let's talk
                    </a>
                  </p>
                )}
              </article>
            ))}
          </div>

          <div className="jbar" role="group" aria-label="Journey milestones">
            <i className="jfill" style={{ width: `${p * 100}%` }} />
            {milestones.map((m, i) => (
              <div
                key={m.tick}
                className={`jt${i === idx ? " on" : ""}${i < idx ? " passed" : ""}`}
                style={{ left: `${(i / (N - 1)) * 100}%` }}
              >
                <button
                  type="button"
                  className="jtick"
                  aria-label={m.tickLabel}
                  onClick={() => goTo(i)}
                />
                <span className="jl">{m.tick}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
