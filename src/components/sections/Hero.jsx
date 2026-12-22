import { useState } from "react";
import { profile } from "../../data/profile";

export default function Hero() {
  const [photoFailed, setPhotoFailed] = useState(false);
  const showPhoto = Boolean(profile.photo) && !photoFailed;

  return (
    <header className="hero" id="home" data-focus="-1" data-nav="home">
      <div className="wrap hero-grid">
        <div className="hero-body">
          <p className="eyebrow">{profile.heroEyebrow}</p>
          <h1>
            I secure networks. Next: <em>the cloud.</em>
          </h1>
          <p className="lede">{profile.heroLede}</p>
          <ul className="chips">
            {profile.chips.map((c) => (
              <li key={c.label} className={c.azure ? "az" : undefined}>
                {c.label}
              </li>
            ))}
          </ul>
          <div className="cta">
            <a className="btn primary" href="#contact">
              Get in touch
            </a>
            <a className="btn ghost" href="#journey">
              See my journey
            </a>
            <a
              className="btn ghost resume-download"
              href="/resume.pdf"
              download="Abhijith-A-Resume.pdf"
            >
              Download resume
            </a>
          </div>
        </div>
        <aside className="badge" aria-label="Profile">
          <div className="photo">
            <span className="ini" aria-hidden="true">
              {profile.initials}
            </span>
            {showPhoto && (
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                onError={() => setPhotoFailed(true)}
              />
            )}
          </div>
          <dl>
            <div>
              <dt>Name</dt>
              <dd>{profile.name}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{profile.role}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                <span className="dot" />
                Open to cloud roles
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </header>
  );
}
