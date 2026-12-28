import { useState, type CSSProperties } from "react";

export type ServiceId = "maintenance" | "repair" | "redesign";
type Language = "en" | "ms";

/* One invented bakery site, drawn in three kinds of trouble, so each service explains itself at a glance. */
function Loaf() {
 return <svg className="shop-loaf" viewBox="0 0 220 170">
  <ellipse cx="110" cy="150" rx="92" ry="9" fill="#d9c3a0"/>
  <path d="M18 112c0-52 42-84 92-84s92 32 92 84c0 26-18 36-38 36H56c-20 0-38-10-38-36Z" fill="#b9682f"/>
  <path d="M30 104c4-40 38-64 80-64s76 24 80 64c-22-16-50-22-80-22s-58 6-80 22Z" fill="#d58a47"/>
  <path d="M66 86c2-18 10-30 22-38M104 80c1-17 7-29 18-37M144 84c0-14 4-24 12-32" fill="none" stroke="#f6dfb8" strokeWidth="9" strokeLinecap="round"/>
 </svg>;
}

function Shop({ language, state }: { language: Language; state: "good" | "stale" | "broken" }) {
 const t = (en: string, ms: string) => language === "en" ? en : ms;
 return <div className={`shop shop-${state}`}>
  <p className="shop-notice">{state === "stale" ? t("Raya 2024 offer, ends April", "Tawaran Raya 2024, tamat April") : t("Open today, 7am to 6pm", "Buka 7 pagi hingga 6 petang")}</p>
  <div className="shop-bar"><b>{t("Corner Bakery", "Roti Simpang")}</b><i>Menu</i><i>{t("Find us", "Lokasi")}</i></div>
  <div className="shop-main">
   <div className="shop-copy">
    <strong>{t("Warm bread, out by seven.", "Roti panas, siap pukul tujuh.")}</strong>
    <span className="shop-button">{t("Order bread", "Tempah roti")}</span>
   </div>
   {state === "good" ? <Loaf/> : <span className="shop-missing">{state === "stale" ? t("Photo coming soon", "Gambar akan datang") : "roti.jpg"}</span>}
  </div>
  {state === "broken" && <p className="shop-error">TypeError: order is not a function</p>}
  <div className="shop-menu"><span>{t("Wholemeal", "Gandum")}</span><span>{t("Banana cake", "Kek pisang")}</span><span>{state === "stale" ? t("Sold out", "Habis") : t("Curry bun", "Roti kari")}</span></div>
 </div>;
}

function Template({ language }: { language: Language }) {
 const t = (en: string, ms: string) => language === "en" ? en : ms;
 return <div className="template">
  <span className="template-badge">✨ {t("AI-powered bakery", "Bakeri dikuasakan AI")}</span>
  <strong>{t("Elevate your bread experience", "Tingkatkan pengalaman roti anda")}</strong>
  <span className="template-button">{t("Get started", "Mula sekarang")} →</span>
  <div className="template-cards">{["⚡", "🚀", "💎"].map((icon, index) => <div key={icon}><i>{icon}</i><b>{[t("Fast", "Pantas"), t("Seamless", "Lancar"), t("Premium", "Premium")][index]}</b><u/><u/></div>)}</div>
 </div>;
}

export default function ServiceCompare({ service, language }: { service: ServiceId; language: Language }) {
 const [position, setPosition] = useState(50);
 const t = (en: string, ms: string) => language === "en" ? en : ms;
 return <figure className="compare">
  <div className="compare-stage" style={{ "--at": position } as CSSProperties}>
   <div className="compare-scene" aria-hidden="true"><Shop language={language} state="good"/></div>
   <div className="compare-scene compare-before" aria-hidden="true">{service === "redesign" ? <Template language={language}/> : <Shop language={language} state={service === "repair" ? "broken" : "stale"}/>}</div>
   <input type="range" min="0" max="100" value={position} onChange={event => setPosition(Number(event.target.value))}
    aria-label={t("Compare the example site before and after", "Bandingkan contoh website sebelum dan selepas")}
    aria-valuetext={t(`${position}% before, ${100 - position}% after`, `${position}% sebelum, ${100 - position}% selepas`)}/>
   <span className="compare-handle" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg></span>
  </div>
  <figcaption><span>{t("Before", "Sebelum")}</span><small>{t("Drag to compare. Illustration, not a client’s site.", "Seret untuk banding. Ilustrasi, bukan website klien.")}</small><span>{t("After", "Selepas")}</span></figcaption>
 </figure>;
}
