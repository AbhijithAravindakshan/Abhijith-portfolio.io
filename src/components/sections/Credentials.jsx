import { useState } from "react";
import {
  credentialGroups,
  practice,
  spokenLanguages,
} from "../../data/credentials";
import CertViewer from "../ui/CertViewer";
import SectionBackground from "../../backgrounds/SectionBackground";

function CredentialCard({ item, onView }) {
  const { title, issuer, mono, file, url, inProgress } = item;
  return (
    <article className="cc">
      <div className="mono" aria-hidden="true">
        {mono}
      </div>
      <div>
        <h4>{title}</h4>
        <p className="by">{issuer}</p>
        <div className="meta">
          <span className={`st ${inProgress ? "wip" : "ok"}`}>
            {inProgress ? "In progress" : "Completed"}
          </span>
          {file ? (
            <button
              type="button"
              className="view"
              aria-label={`View certificate: ${title}`}
              onClick={() => onView(item)}
            >
              View certificate
            </button>
          ) : url ? (
            <a
              className="view"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Verify certificate
            </a>
          ) : (
            <span className="na">
              {inProgress
                ? "Currently studying"
                : "Certificate available on request"}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Credentials() {
  const [viewing, setViewing] = useState(null);

  const all = credentialGroups.flatMap((g) => g.items);
  const earned = all.filter((c) => !c.inProgress);
  const inProgress = all.length - earned.length;
  const issuers = new Set(earned.map((c) => c.issuer)).size;

  const stats = [
    [earned.length, "Earned"],
    [inProgress, "In progress"],
    ["Top 4%", "TryHackMe ranking"],
    [issuers, "Issuers"],
  ];

  return (
    <section
      className="sec"
      id="credentials"
      data-focus="4"
      data-nav="credentials"
    >
      <SectionBackground scene="vault" id="cbg" />
      <div className="wrap">
        <div className="sheet wide">
          <p className="eyebrow">Credentials</p>
          <h2>Proof, and what is next.</h2>
          <p className="lede s">
            Certifications and training that back up the hands-on work above.
          </p>

          <div className="cstats">
            {stats.map(([value, label]) => (
              <div key={label}>
                <b>{value}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div>
            {credentialGroups.map((group) => (
              <div key={group.heading}>
                <h3 className="cg-h">{group.heading}</h3>
                <div className="ccards">
                  {group.items.map((item) => (
                    <CredentialCard
                      key={item.title}
                      item={item}
                      onView={setViewing}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="two">
            <div>
              <h3>Practice</h3>
              <ul className="list">
                <li>
                  {practice.name}
                  <small>{practice.detail}</small>
                </li>
              </ul>
            </div>
            <div>
              <h3>Languages</h3>
              <ul className="list">
                <li>
                  {spokenLanguages.main}
                  <small>{spokenLanguages.more}</small>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <CertViewer credential={viewing} onClose={() => setViewing(null)} />
    </section>
  );
}
