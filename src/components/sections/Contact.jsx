import { useMemo, useRef, useState } from "react";
import { profile } from "../../data/profile";
import { useClock } from "../../hooks/useClock";
import CopyButton from "../ui/CopyButton";
import SectionBackground from "../../backgrounds/SectionBackground";

const TOPICS = [
  "Interview invitation",
  "Job opportunity",
  "Collaboration",
  "Something else",
];
const DEFAULT_NOTE =
  "The draft above updates as you type. Nothing is sent from this page.";

/** Builds the subject and body of the email draft from the form values. */
function buildDraft({ name, email, company, topic, message }) {
  const subject = `[Portfolio] ${topic}${name.trim() ? ` - ${name.trim()}` : ""}`;
  const lines = [
    `Hi ${profile.name.split(" ")[0]},`,
    "",
    message.trim() || "(Your message)",
    "",
    "Regards,",
    name.trim() || "(Your name)",
  ];
  const extra = [email.trim(), company.trim()].filter(Boolean);
  if (extra.length) lines.push(extra.join(" | "));
  return { subject, body: lines.join("\n") };
}

export default function Contact() {
  const clock = useClock(profile.timezone);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    topic: TOPICS[0],
    message: "",
  });
  const [note, setNote] = useState(DEFAULT_NOTE);
  const nameRef = useRef(null);
  const messageRef = useRef(null);
  const mailRef = useRef(null);
  const telRef = useRef(null);

  const draft = useMemo(() => buildDraft(form), [form]);
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`;

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSend = (e) => {
    if (!form.name.trim()) {
      e.preventDefault();
      setNote("Add your name first.");
      nameRef.current?.focus();
      return;
    }
    if (!form.message.trim()) {
      e.preventDefault();
      setNote("Add a short message first.");
      messageRef.current?.focus();
      return;
    }
    setNote(
      `If your email app did not open, use Copy draft and send it to ${profile.email}.`,
    );
  };

  const details = [
    { label: "Email", ref: mailRef, value: profile.email, copy: true },
    { label: "Phone", ref: telRef, value: profile.phone, copy: true },
    { label: "Location", value: profile.location, small: clock },
    {
      label: "Status",
      value: (
        <>
          <span className="dot" />
          Open to cloud security roles
        </>
      ),
    },
    { label: "Work", value: profile.workAuth },
    { label: "Languages", value: profile.languages },
  ];

  return (
    <section className="sec" id="contact" data-focus="4" data-nav="contact">
      <SectionBackground scene="dusk" id="kbg" />
      <div className="wrap">
        <div className="sheet wide">
          <p className="eyebrow">Contact</p>
          <h2>Let's talk cloud security.</h2>
          <p className="lede s">
            Hiring for a cloud security, SOC or Azure security role? Use the
            details on the left or write a note on the right and I will see it
            in my inbox.
          </p>
          <div className="contact">
            <ul className="cl">
              {details.map((d) => (
                <li key={d.label}>
                  <span className="lab">{d.label}</span>
                  <span className="val" ref={d.ref}>
                    {d.value}
                    {d.small && <small>{d.small}</small>}
                  </span>
                  {d.copy ? (
                    <CopyButton text={d.value} selectRef={d.ref} />
                  ) : (
                    <span />
                  )}
                </li>
              ))}
            </ul>

            <form
              className="cf"
              id="cf"
              noValidate
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="row2">
                <div className="fld">
                  <label htmlFor="c-name">Your name</label>
                  <input
                    id="c-name"
                    ref={nameRef}
                    type="text"
                    autoComplete="name"
                    placeholder="Full name"
                    value={form.name}
                    onChange={set("name")}
                  />
                </div>
                <div className="fld">
                  <label htmlFor="c-email">Your email</label>
                  <input
                    id="c-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={set("email")}
                  />
                </div>
              </div>
              <div className="row2">
                <div className="fld">
                  <label htmlFor="c-co">Company</label>
                  <input
                    id="c-co"
                    type="text"
                    autoComplete="organization"
                    placeholder="Optional"
                    value={form.company}
                    onChange={set("company")}
                  />
                </div>
                <div className="fld">
                  <label htmlFor="c-topic">About</label>
                  <select
                    id="c-topic"
                    value={form.topic}
                    onChange={set("topic")}
                  >
                    {TOPICS.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="fld">
                <label htmlFor="c-msg">Message</label>
                <textarea
                  id="c-msg"
                  ref={messageRef}
                  rows={4}
                  placeholder="Tell me about the role and what you would like to discuss."
                  value={form.message}
                  onChange={set("message")}
                />
              </div>

              <div className="draft" aria-live="polite">
                <header>
                  <span>
                    <b>To</b>
                    {profile.email}
                  </span>
                  <span>
                    <b>Subject</b>
                    <span>{draft.subject}</span>
                  </span>
                </header>
                <pre>{draft.body}</pre>
              </div>
              <div className="actions">
                <a
                  className="btn primary"
                  id="send"
                  href={mailto}
                  onClick={onSend}
                >
                  Open in email app
                </a>
                <CopyButton
                  className="btn ghost"
                  idleLabel="Copy draft"
                  text={`To: ${profile.email}\nSubject: ${draft.subject}\n\n${draft.body}`}
                  onDone={(ok) =>
                    setNote(
                      ok
                        ? `Draft copied. Paste it into your email and send it to ${profile.email}.`
                        : note,
                    )
                  }
                />
              </div>
              <p className="note" id="cnote" role="status">
                {note}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
