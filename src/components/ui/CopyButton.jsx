import { useRef, useState, useEffect } from "react";

/**
 * Copies text to the clipboard and briefly shows feedback.
 * If the Clipboard API fails, the optional `selectRef` element is selected so
 * the visitor can copy manually.
 */
export default function CopyButton({
  text,
  selectRef,
  className = "mini",
  idleLabel = "Copy",
  onDone,
}) {
  const [label, setLabel] = useState(idleLabel);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const flash = (msg, ms) => {
    setLabel(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setLabel(idleLabel), ms);
  };

  const selectFallback = () => {
    const el = selectRef?.current;
    if (el) {
      try {
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      } catch {
        /* selection is a best-effort fallback */
      }
    }
    flash("Press copy", 2400);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      flash("Copied", 1600);
      onDone?.(true);
    } catch {
      selectFallback();
      onDone?.(false);
    }
  };

  return (
    <button className={className} type="button" onClick={copy}>
      {label}
    </button>
  );
}
