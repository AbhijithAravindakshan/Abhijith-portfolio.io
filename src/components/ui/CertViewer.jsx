import { useEffect, useRef } from "react";

const isPdf = (file) => /\.pdf(\?|#|$)/i.test(file);

/** Modal viewer for a certificate image or PDF. Pass `null` to close. */
export default function CertViewer({ credential, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (credential && !dialog.open) dialog.showModal();
    if (!credential && dialog.open) dialog.close();
  }, [credential]);

  return (
    <dialog
      id="certbox"
      ref={ref}
      aria-labelledby="cbt"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className="cb-head">
        <div>
          <b id="cbt">{credential?.title}</b>
          <span>{credential?.issuer}</span>
        </div>
        <button className="close" type="button" onClick={onClose}>
          Close
        </button>
      </div>
      <div className="cb-body">
        {credential &&
          (isPdf(credential.file) ? (
            <iframe title={credential.title} src={credential.file} />
          ) : (
            <img
              src={credential.file}
              alt={`${credential.title} certificate`}
            />
          ))}
      </div>
    </dialog>
  );
}
