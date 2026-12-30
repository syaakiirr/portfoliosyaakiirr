import { useEffect, useRef, useState, type FormEvent } from "react";
import "./fold-send.css";

type Stage = "ready" | "fold" | "fly" | "done";

// A message box whose send button lets a paper plane go, after React Bits' Fold Send.
// Nothing is posted from this site: it opens WhatsApp with the message filled in, and the visitor sends it there.
export default function FoldSend({ language }: { language: "en" | "ms" }) {
  const t = (en: string, ms: string) => language === "en" ? en : ms;
  const [stage, setStage] = useState<Stage>("ready");
  const [message, setMessage] = useState("");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const send = (event: FormEvent) => {
    event.preventDefault();
    if (stage !== "ready") return;
    const text = message.trim(), url = `https://wa.me/60165057883${text ? `?text=${encodeURIComponent(text)}` : ""}`;
    const open = () => {
      const tab = window.open(url, "_blank");
      if (tab) tab.opener = null;
      else window.location.assign(url);
    };
    const later = (delay: number, run: () => void) => timers.current.push(setTimeout(run, delay));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { open(); setStage("done"); later(2200, () => setStage("ready")); return; }
    setStage("fold");
    later(300, () => setStage("fly"));
    later(780, () => { setStage("done"); open(); });
    later(3200, () => setStage("ready"));
  };

  return <form className="fold-form" onSubmit={send}>
    <label htmlFor="fold-message">{t("Your message", "Mesej anda")}</label>
    <div className="fold-row">
      <textarea id="fold-message" rows={2} maxLength={600} value={message} onChange={event => setMessage(event.target.value)} placeholder={t("I have an idea for a website.", "Saya ada idea untuk website.")} />
      <button type="submit" className={`fold-button is-${stage}`} aria-disabled={stage !== "ready"}>
        <span className="fold-surface" aria-hidden="true" />
        <span className="fold-glyph" aria-hidden="true">
          {stage === "done"
            ? <svg viewBox="0 0 32 32"><path className="fold-tick" d="M6 17l7 7L26 9" pathLength={1} /></svg>
            : <svg viewBox="0 0 32 32"><path className="fold-plane" d="M3 14 29 4 20 28l-6-9z" /><path className="fold-crease" d="M29 4 14 19v8l4-5" /></svg>}
        </span>
        <span className="fold-label">{stage === "done" ? t("WhatsApp opened", "WhatsApp dibuka") : t("Send on WhatsApp", "Hantar di WhatsApp")}</span>
      </button>
    </div>
    <span className="sr-only" role="status">{stage === "done" ? t("WhatsApp opened in a new tab.", "WhatsApp dibuka dalam tab baharu.") : ""}</span>
  </form>;
}
