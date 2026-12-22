import { useRef, useState } from "react";
import { projects } from "../../data/projects";
import ProjectCase from "../ui/ProjectCase";
import SectionBackground from "../../backgrounds/SectionBackground";

export default function Projects() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);

  const select = (i, focusTab) => {
    setActive(i);
    if (focusTab) tabRefs.current[i]?.focus();
  };

  const onKeyDown = (e, i) => {
    const n = projects.length;
    if (e.key === "ArrowRight") select((i + 1) % n, true);
    else if (e.key === "ArrowLeft") select((i + n - 1) % n, true);
  };

  return (
    <section className="sec" id="projects" data-focus="4" data-nav="projects">
      <SectionBackground scene="network" id="pbg" />
      <div className="wrap">
        <div className="sheet wide">
          <p className="eyebrow">Projects</p>
          <h2>Selected security &amp; web projects.</h2>
          <p className="lede s">
            Cybersecurity labs and live websites. Select a project to see what
            I built and explore the published sites.
          </p>

          <div className="tabs" role="tablist" aria-label="Projects">
            {projects.map((p, i) => (
              <button
                key={p.id}
                ref={(el) => (tabRefs.current[i] = el)}
                className="tab"
                role="tab"
                id={`t-${p.id}`}
                aria-selected={i === active}
                aria-controls={`p-${p.id}`}
                tabIndex={i === active ? 0 : -1}
                type="button"
                onClick={() => select(i, false)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                {p.tab}
              </button>
            ))}
          </div>

          {projects.map((p, i) => (
            <ProjectCase key={p.id} project={p} active={i === active} />
          ))}
        </div>
      </div>
    </section>
  );
}
