/** Terminal-style panels shown under a project's Goal / Built / Outcome trio. */
function CodeBlock({ block }) {
  return (
    <div className="term">
      <div className="term-bar">
        <b>{block.file}</b>
        <span>{block.note}</span>
      </div>
      <pre>
        <code>
          {block.lines.map((line, i) => (
            <span key={i}>
              {line.map(([cls, text], j) =>
                cls ? (
                  <span key={j} className={`t-${cls}`}>
                    {text}
                  </span>
                ) : (
                  text
                ),
              )}
              {i < block.lines.length - 1 ? "\n" : ""}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

function Extra({ block }) {
  switch (block.kind) {
    case "links":
      return (
        <div className="term">
          <div className="term-bar">
            <b>{block.title}</b>
            <span>
              {block.note || `${block.items.length} published projects`}
            </span>
          </div>
          <ul className="project-links">
            {block.items.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  <strong>{item.label}</strong>
                  <span>{item.description}</span>
                  <small>{item.action || "Visit site"} ↗</small>
                </a>
              </li>
            ))}
          </ul>
        </div>
      );
    case "code":
      return <CodeBlock block={block} />;
    case "severity":
      return (
        <div className="term">
          <div className="term-bar">
            <b>{block.title}</b>
            <span>{block.note}</span>
          </div>
          <ul className="sev">
            {block.bands.map(([cls, label]) => (
              <li key={label} className={cls}>
                {label}
              </li>
            ))}
          </ul>
        </div>
      );
    case "outline":
      return (
        <div className="term">
          <div className="term-bar">
            <b>{block.title}</b>
            <span>{block.note}</span>
          </div>
          <ol className="outline">
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      );
    case "table":
      return (
        <div className="tblwrap">
          <table className="tbl">
            <thead>
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell) => (
                    <td key={cell}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null;
  }
}

export default function ProjectCase({ project, active }) {
  const {
    id,
    title,
    caseNo,
    tags,
    stackLabel,
    flow,
    flowLabel,
    goal,
    built,
    outcome,
    extras,
  } = project;
  return (
    <div
      className={`case${active ? " on" : ""}`}
      id={`p-${id}`}
      role="tabpanel"
      aria-labelledby={`t-${id}`}
    >
      <div className="case-head">
        <h3>{title}</h3>
        <span className="case-no">{caseNo}</span>
      </div>
      {stackLabel && <p className="stack-label">{stackLabel}</p>}
      <ul className="tags">
        {tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      {flow && (
        <ol
          className="flow"
          style={{ "--n": flow.length }}
          aria-label={flowLabel}
        >
          {flow.map(([name, text]) => (
            <li key={name}>
              <b>{name}</b>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      )}
      <div className="trio">
        <div>
          <h4>Goal</h4>
          <p>{goal}</p>
        </div>
        <div>
          <h4>What I built</h4>
          <p>{built}</p>
        </div>
        <div>
          <h4>Outcome</h4>
          <p>{outcome}</p>
        </div>
      </div>
      {extras.map((block, i) => (
        <Extra key={i} block={block} />
      ))}
    </div>
  );
}
