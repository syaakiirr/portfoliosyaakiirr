import { useEffect, useRef } from "react";

type Language = "en" | "ms";
type Demo = { value: number; onChange: (value: number) => void; language: Language };

/* Status ring, after React Bits' Status Mark: dashes while new, an arc while the job runs, then a tick. */
export function StatusMark({ value, label }: { value: number; label: string }) {
 const state = value >= 100 ? "done" : value > 0 ? "running" : "new";
 return <span className={`status is-${state}`}>
  <svg viewBox="0 0 24 24" aria-hidden="true">
   <circle className="status-dashes" cx="12" cy="12" r="9"/>
   <circle className="status-arc" cx="12" cy="12" r="9" pathLength={100} style={{ strokeDashoffset: 100 - value }}/>
   <path d="M7.5 12.3l3 3 6.2-6.5" pathLength={1}/>
  </svg>
  {label}
 </span>;
}

/* Works through a job by itself, once, when it is on screen. Under five seconds in all. */
function useWork(steps: number, { value, onChange }: Demo) {
 const root = useRef<HTMLDivElement>(null), change = useRef(onChange), start = useRef(value);
 change.current = onChange;
 useEffect(() => {
  if (start.current >= 100) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { change.current(100); return; }
  const timers: ReturnType<typeof setTimeout>[] = [];
  const observer = new IntersectionObserver(([entry]) => {
   if (!entry.isIntersecting) return;
   observer.disconnect();
   for (let i = 1; i <= steps; i++) timers.push(setTimeout(() => change.current(i / steps * 100), 300 + i * 780));
  }, { threshold: .35 });
  observer.observe(root.current!);
  return () => { observer.disconnect(); timers.forEach(clearTimeout); };
 }, [steps]);
 return { root, done: Math.round(value / 100 * steps) };
}

export function PlanDemo(props: Demo) {
 const { root, done } = useWork(4, props);
 const parts = [
  <><path d="M30 46h54M236 46h34M284 46h34M332 46h38"/><path d="M16 66h368"/></>,
  <><path d="M30 96h150M30 114h122M30 136h96"/><path d="M30 156h70v20H30zM220 88h150v92H220z"/><path d="M220 180l52-48 34 30 22-18 42 36"/></>,
  <path d="M30 200h104v48H30zM148 200h104v48H148zM266 200h104v48H266z"/>,
  <path d="M16 264h368M30 282h110M300 273h70v18h-70z"/>,
 ];
 return <div className="plan" ref={root}>
  <svg viewBox="0 0 400 304" aria-hidden="true">
   <path className="plan-frame" d="M16 10h368v284H16zM16 28h368M26 19h.1M36 19h.1M46 19h.1"/>
   {parts.map((drawing, i) => <g key={i} className={i < done ? "is-drawn" : undefined}>{drawing}</g>)}
  </svg>
 </div>;
}

export function StepperDemo({ value, onChange, language }: Demo) {
 const t = (en: string, ms: string) => language === "en" ? en : ms;
 const step = Math.max(0, Math.round(value / 25) - 1);
 const last = useRef(step), forward = step >= last.current;
 useEffect(() => { last.current = step; }, [step]);
 const steps = [
  { name: t("Submit", "Hantar"), line: t("Staff fill in one form.", "Staff isi satu borang."), show: <dl><dt>{t("Item", "Barang")}</dt><dd>{t("Office chairs", "Kerusi pejabat")}</dd><dt>{t("Quantity", "Kuantiti")}</dt><dd>6</dd></dl> },
  { name: t("Review", "Semak"), line: t("The manager sees it straight away.", "Pengurus terus nampak permohonan itu."), show: <blockquote>{t("Four is enough for the new room.", "Empat sudah cukup untuk bilik baharu.")}</blockquote> },
  { name: t("Approve", "Lulus"), line: t("One decision, with a name on it.", "Satu keputusan, dengan nama pelulus."), show: <span className="stamp">{t("Approved", "Diluluskan")}</span> },
  { name: t("Report", "Laporan"), line: t("Every request ends up in one list.", "Semua permohonan masuk dalam satu senarai."), show: <table><tbody><tr><td>{t("Office chairs", "Kerusi pejabat")}</td><td>4</td><td>{t("Approved", "Lulus")}</td></tr><tr><td>{t("Printer ink", "Dakwat printer")}</td><td>2</td><td>{t("In review", "Disemak")}</td></tr></tbody></table> },
 ];
 const go = (next: number) => onChange((next + 1) * 25);
 return <div className="stepper">
  <ol>{steps.map((item, i) => <li key={item.name} className={i < step ? "is-past" : i === step ? "is-now" : undefined}>
   <button type="button" aria-current={i === step ? "step" : undefined} onClick={() => go(i)}><i>{i + 1}</i>{item.name}</button>
  </li>)}</ol>
  <div className="stepper-view" aria-live="polite"><div key={step} className={forward ? "from-right" : "from-left"}>
   <p>{steps[step].line}</p>{steps[step].show}
  </div></div>
  <div className="stepper-move">
   <button type="button" disabled={step === 0} onClick={() => go(step - 1)}>{t("Back", "Kembali")}</button>
   <button type="button" disabled={step === 3} onClick={() => go(step + 1)}>{t("Next step", "Seterusnya")}</button>
  </div>
 </div>;
}

export function ChecklistDemo(props: Demo) {
 const t = (en: string, ms: string) => props.language === "en" ? en : ms;
 const { root, done } = useWork(5, props);
 const jobs = [
  t("Back up the site first", "Backup website dahulu"),
  t("Security updates", "Kemas kini keselamatan"),
  t("Plugins and packages", "Plugin dan pakej"),
  t("New wording and photos", "Ayat dan gambar baharu"),
  t("Test links and forms", "Uji pautan dan borang"),
 ];
 return <div className="checklist" ref={root}><ul>{jobs.map((job, i) => <li key={job} className={i < done ? "is-ticked" : undefined}>
  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7.5 12.3l3 3 6.2-6.5" pathLength={1}/></svg><span>{job}</span>
 </li>)}</ul></div>;
}

/* What a ticket covers, ticked as its demo gets there. */
export function PartsList({ items, done }: { items: string[]; done: number }) {
 return <ol className="parts">{items.map((item, i) => <li key={item} className={i < done ? "is-ticked" : undefined}>
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M7.5 12.3l3 3 6.2-6.5" pathLength={1}/></svg>{item}
 </li>)}</ol>;
}

/* Code changes that follow the repair slider, after React Bits' Rewrite Diff. */
export function RepairDiff({ value, language }: { value: number; language: Language }) {
 const changes = [[30, "onClick={order}", "onClick={openOrder}"], [55, "width: 1200px;", "max-width: 100%;"], [80, "position: absolute;", "display: grid;"]] as const;
 return <div className="diff" role="img" aria-label={language === "en" ? "Three lines of code being corrected as the site is repaired" : "Tiga baris kod dibetulkan semasa website dibaiki"}>
  {changes.map(([at, before, after]) => <div key={at} className={value >= at ? "is-fixed" : undefined}><code>{before}</code><code>{after}</code></div>)}
 </div>;
}
