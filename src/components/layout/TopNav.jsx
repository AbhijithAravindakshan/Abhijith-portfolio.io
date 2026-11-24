import { useEffect, useRef } from "react";
import { navLinks, profile } from "../../data/profile";
import { useActiveSection } from "../../hooks/useActiveSection";

export default function TopNav() {
  const active = useActiveSection();
  const navRef = useRef(null);

  /* keep the active link centred when the nav scrolls horizontally on phones */
  useEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector("[aria-current]");
    if (nav && link) {
      nav.scrollTo({
        left: link.offsetLeft - nav.clientWidth / 2 + link.clientWidth / 2,
        behavior: "smooth",
      });
    }
  }, [active]);

  return (
    <div className="topnav">
      <div className="wrap navrow">
        <a className="brand" href="#home">
          <i />
          <span className="bn">{profile.name}</span>
        </a>
        <nav aria-label="Sections" ref={navRef}>
          {navLinks.map((l) => (
            <a
              key={l.key}
              href={l.href}
              aria-current={active === l.key ? "true" : undefined}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
