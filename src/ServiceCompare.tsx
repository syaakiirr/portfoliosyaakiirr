import { memo, useEffect, useRef, useState, type CSSProperties } from "react";

export type CompareId = "repair" | "redesign";
type Language = "en" | "ms";
type Text = Record<Language, string>;

const ends: Record<CompareId, { after: Text; hint: Text }> = {
 repair: { after: { en: "Repaired", ms: "Dibaiki" }, hint: { en: "Drag to repair it", ms: "Seret untuk baiki" } },
 redesign: { after: { en: "Redesigned", ms: "Direka semula" }, hint: { en: "Drag to redesign it", ms: "Seret untuk reka semula" } },
};

function Loaf() {
 return <svg viewBox="0 0 220 170">
  <ellipse cx="110" cy="150" rx="92" ry="9" fill="#d9c3a0"/>
  <path d="M18 112c0-52 42-84 92-84s92 32 92 84c0 26-18 36-38 36H56c-20 0-38-10-38-36Z" fill="#b9682f"/>
  <path d="M30 104c4-40 38-64 80-64s76 24 80 64c-22-16-50-22-80-22s-58 6-80 22Z" fill="#d58a47"/>
  <path d="M66 86c2-18 10-30 22-38M104 80c1-17 7-29 18-37M144 84c0-14 4-24 12-32" fill="none" stroke="#f6dfb8" strokeWidth="9" strokeLinecap="round"/>
 </svg>;
}

/* One invented bakery site. Every part knows its finished position; services.css gives each service a different
   starting fault, and --fix (0 to 1) carries the parts from one to the other. */
const Scene = memo(function Scene({ service, language }: { service: CompareId; language: Language }) {
 const t = (en: string, ms: string) => language === "en" ? en : ms;
 const cards = [["⚡", t("Fast", "Pantas")], ["🚀", t("Seamless", "Lancar")], ["💎", t("Premium", "Premium")]];
 const menu = [t("Wholemeal", "Gandum"), t("Banana cake", "Kek pisang"), t("Curry bun", "Roti kari")];
 return <div className={`scene scene-${service}`} aria-hidden="true">
  <div className="part scene-notice">{t("Open today, 7am to 6pm", "Buka 7 pagi hingga 6 petang")}</div>
  <b className="part scene-brand">{t("Corner Bakery", "Roti Simpang")}</b>
  <div className="part scene-nav"><span>Menu</span><span>{t("Find us", "Lokasi")}</span></div>
  <strong className="part scene-line scene-line-1">{t("Warm bread,", "Roti panas,")}</strong>
  <strong className="part scene-line scene-line-2">{t("out by seven.", "siap jam tujuh.")}</strong>
  <span className="part scene-button">{t("Order bread", "Tempah roti")}</span>
  <div className="part scene-photo">
   {service === "repair" && <span className="was">roti.jpg</span>}
   <Loaf/>
  </div>
  <div className="part scene-rule"/>
  {menu.map((item, index) => <span key={item} className={`part scene-item scene-item-${index + 1}`}>{item}</span>)}
  {service === "repair" && <span className="part scene-error">TypeError: order is not a function</span>}
  {service === "redesign" && <div className="template">
   <div className="part template-sky"/>
   <span className="part template-badge">✨ {t("AI-powered bakery", "Bakeri dikuasakan AI")}</span>
   <strong className="part template-title">{t("Elevate your bread experience", "Tingkatkan pengalaman roti anda")}</strong>
   <span className="part template-button">{t("Get started", "Mula sekarang")} →</span>
   {cards.map(([icon, label], index) => <div key={icon} className={`part template-card template-card-${index + 1}`}><i>{icon}</i><b>{label}</b><u/><u/></div>)}
  </div>}
 </div>;
});

export default function ServiceCompare({ service, value, onChange, language }: { service: CompareId; value: number; onChange: (value: number) => void; language: Language }) {
 const figure = useRef<HTMLDivElement>(null);
 const [seen, setSeen] = useState(false);
 const [touched, setTouched] = useState(value > 0);
 const text = ends[service];

 useEffect(() => {
  const observer = new IntersectionObserver(([entry]) => {
   if (!entry.isIntersecting) return;
   setSeen(true);
   observer.disconnect();
  }, { threshold: .4 });
  observer.observe(figure.current!);
  return () => observer.disconnect();
 }, []);

 const state = [seen && "is-seen", touched && "is-touched"].filter(Boolean).join(" ");

 return <div ref={figure} className={`compare ${state}`} style={{ "--fix": value / 100 } as CSSProperties}>
  <div className="compare-drag">
   <div className="compare-stage">
    <Scene service={service} language={language}/>
   </div>
   <div className="compare-rail" aria-hidden="true"><span className="compare-handle"><svg viewBox="0 0 24 24"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg></span></div>
   <input type="range" min="0" max="100" value={value} aria-label={text.hint[language]}
    aria-valuetext={`${value}% ${text.after[language].toLowerCase()}`}
    onChange={event => { setTouched(true); onChange(Number(event.target.value)); }}/>
  </div>
 </div>;
}
