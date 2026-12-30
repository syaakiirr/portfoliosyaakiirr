import { useEffect, useRef, useState, type MouseEvent } from "react";

// The ticket's stub is the contact link, after React Bits' Tear Ticket: it rips off along the holes, then WhatsApp opens.
export default function TearTicket({ href, job, label, language }: { href: string; job: string; label: string; language: "en" | "ms" }) {
 const [torn, setTorn] = useState(false);
 const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
 useEffect(() => () => timers.current.forEach(clearTimeout), []);
 const tear = (event: MouseEvent) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  event.preventDefault();
  if (torn) return;
  setTorn(true);
  timers.current = [
   setTimeout(() => { const tab = window.open(href, "_blank"); if (tab) tab.opener = null; else window.location.assign(href); }, 620),
   setTimeout(() => setTorn(false), 2600),
  ];
 };
 return <div className={`tear${torn ? " is-torn" : ""}`}>
  <p role="status">{torn ? (language === "en" ? "WhatsApp opened in a new tab." : "WhatsApp dibuka dalam tab baharu.") : ""}</p>
  <a href={href} target="_blank" rel="noreferrer" onClick={tear}><span>{label}</span><small aria-hidden="true">{job}</small></a>
 </div>;
}
