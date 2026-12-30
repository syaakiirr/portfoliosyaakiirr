import { useEffect, useRef } from "react";
import { spillKeyframes } from "./inkSpill";
import "./project-grid.css";

type Landing = { index: number; u: number; v: number; width: number; height: number; ink: Keyframe[] };
const DRY = "circle(0px at 0px 0px)";

const work = [
 { id: "socihr", name: "SociHR", stack: "React · ASP.NET · Supabase", en: "Staff engagement, in one place.", ms: "Engagement staff, dalam satu tempat." },
 { id: "traceoo", name: "Traceoo", stack: "Next.js · Supabase · Cloudinary · Gemini API", en: "Applications, with a clearer picture.", ms: "Permohonan dengan gambaran lebih jelas." },
 { id: "fm-data", name: "FM Data", stack: "Vanilla JavaScript SPA · Supabase", en: "Bank facilities, organised.", ms: "Bank facility, lebih tersusun." },
 { id: "hasanah-gold", name: "Hasanah Gold", stack: "React · TypeScript · Three.js · Blender", en: "A gold store, open for browsing.", ms: "Kedai emas, boleh dilihat dari rumah." },
];

// Grey screenshots that turn to colour around the cursor, after React Bits' Chroma Grid.
// The grey copies are saved files, so nothing is filtered while the light moves.
export default function ProjectGrid({ language }: { language: "en" | "ms" }) {
 const t = (en: string, ms: string) => language === "en" ? en : ms;
 const grid = useRef<HTMLDivElement>(null), helmet = useRef<HTMLSpanElement>(null);

 // The helmet jumps to a random spot on a random card and soaks in, which spills colour over the card like ink.
 // Before it leaves, it draws the colour back to that spot and climbs out again.
 useEffect(() => {
  const element = grid.current, hopper = helmet.current, body = hopper?.querySelector("img");
  if (!element || !hopper || !body) return;
  const shots = [...element.querySelectorAll<HTMLElement>(".chroma-shot")], inks = shots.map(shot => shot.querySelector<HTMLElement>(".chroma-ink")!);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let visible = false, gone = false, flying = false;
  const moving = new Set<Animation>(), waits = new Set<ReturnType<typeof setTimeout>>();
  const nap = (time: number) => new Promise<void>(done => { const id = setTimeout(() => { waits.delete(id); done(); }, time); waits.add(id); });
  const play = (target: Element, frames: Keyframe[], options: KeyframeAnimationOptions) => new Promise<void>(done => {
   const animation = target.animate(frames, options);
   moving.add(animation);
   animation.onfinish = () => { moving.delete(animation); done(); };
  });
  // Any card but the one it is on, and any spot on it. The ink is worked out here, while nothing is moving.
  const choose = (index: number, u = .06 + Math.random() * .88, v = .06 + Math.random() * .88): Landing => {
   const { width, height } = shots[index].getBoundingClientRect();
   return { index, u, v, width, height, ink: spillKeyframes(width * u, height * v, width, height) };
  };
  let at = choose(0, .74, .42);
  const spot = () => {
   const box = shots[at.index].getBoundingClientRect(), from = element.getBoundingClientRect();
   return { left: box.left - from.left + box.width * at.u - hopper.offsetWidth / 2, top: box.top - from.top + box.height * at.v - hopper.offsetHeight / 2 };
  };
  const place = () => { const to = spot(); hopper.style.transform = `translate(${to.left}px,${to.top}px)`; return to; };
  const soakIn = async () => {
   const ink = inks[at.index];
   shots[at.index].classList.add("is-lit");
   body.style.transform = "scale(0)";
   ink.style.clipPath = "none";
   await Promise.all([
    play(ink, at.ink, { duration: 950 }),
    play(body, [{ transform: "scale(1.22,.76)" }, { transform: "scale(.94,1.08)", offset: .28 }, { transform: "scale(0)" }], { duration: 420, easing: "ease-in" }),
   ]);
  };
  const drawOut = async () => {
   const ink = inks[at.index];
   ink.style.clipPath = DRY;
   body.style.transform = "";
   await Promise.all([
    play(ink, at.ink, { duration: 700, direction: "reverse" }),
    play(body, [{ transform: "scale(0)" }, { transform: "scale(1.2)", offset: .6 }, { transform: "scale(1.14,.82)", offset: .85 }, { transform: "none" }], { duration: 330, delay: 320, fill: "backwards", easing: "ease-out" }),
   ]);
   shots[at.index].classList.remove("is-lit");
  };
  const jump = async (next: Landing) => {
   const from = spot(), box = shots[next.index].getBoundingClientRect();
   at = Math.abs(box.width - next.width) > 1 ? choose(next.index, next.u, next.v) : next;
   const to = place(), dx = to.left - from.left, dy = to.top - from.top;
   const lift = 34 + Math.abs(dx) * .07, lean = Math.max(-24, Math.min(24, dx * .08));
   flying = true;
   await play(hopper, Array.from({ length: 15 }, (_, i) => {
    const p = i / 14, arc = Math.sin(p * Math.PI);
    return { transform: `translate(${from.left + dx * p}px,${from.top + dy * p - arc * lift}px) rotate(${arc * lean}deg)` };
   }), { duration: Math.min(420, 240 + Math.hypot(dx, dy) * .24), easing: "cubic-bezier(.4,.1,.6,.9)" });
   flying = false;
  };
  const live = async () => {
   await nap(500);
   await soakIn();
   while (!gone) {
    await nap(250);
    const others = shots.map((_, i) => i).filter(i => i !== at.index), next = choose(others[Math.floor(Math.random() * others.length)]);
    await nap(450 + Math.random() * 800);
    while (!visible || document.hidden) await nap(400);
    // Turned narrower or wider while resting: the ink has to fit the card again before it is drawn back.
    if (Math.abs(shots[at.index].getBoundingClientRect().width - at.width) > 1) at = choose(at.index, at.u, at.v);
    await drawOut();
    await jump(next);
    await soakIn();
   }
  };
  const size = new ResizeObserver(() => { if (!flying) place(); });
  size.observe(element);
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
  observer.observe(element);
  place();
  if (still) { shots[at.index].classList.add("is-lit"); inks[at.index].style.clipPath = "none"; }
  else void live();
  return () => { gone = true; waits.forEach(clearTimeout); moving.forEach(animation => { animation.onfinish = null; animation.cancel(); }); body.style.transform = ""; shots.forEach(shot => shot.classList.remove("is-lit")); inks.forEach(ink => { ink.style.clipPath = ""; }); size.disconnect(); observer.disconnect(); };
 }, []);

 // The cursor still carries its own patch of colour over any card.
 useEffect(() => {
  const element = grid.current;
  if (!element || matchMedia("(hover: none)").matches) return;
  const shots = [...element.querySelectorAll<HTMLElement>(".chroma-shot")], colours = shots.map(shot => shot.querySelector<HTMLElement>(".chroma-colour")!);
  const lit = shots.map(() => false);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const now = { x: 0, y: 0, r: 0 }, aim = { x: 0, y: 0, r: 0 };
  let request = 0, last = 0;
  const step = (time: number) => {
   const k = reduced ? 1 : 1 - Math.exp(-Math.min(.05, (time - last) / 1000) * 10);
   last = time;
   now.x += (aim.x - now.x) * k; now.y += (aim.y - now.y) * k; now.r += (aim.r - now.r) * k;
   const still = Math.abs(aim.x - now.x) + Math.abs(aim.y - now.y) + Math.abs(aim.r - now.r) < .8;
   if (still) Object.assign(now, aim);
   const boxes = shots.map(shot => shot.getBoundingClientRect());
   boxes.forEach((box, i) => {
    const x = now.x - box.left, y = now.y - box.top, style = colours[i].style;
    const near = now.r > 1 && x > -now.r && y > -now.r && x < box.width + now.r && y < box.height + now.r;
    if (near) { style.setProperty("--x", `${x.toFixed(0)}px`); style.setProperty("--y", `${y.toFixed(0)}px`); style.setProperty("--r", `${now.r.toFixed(0)}px`); }
    else if (lit[i]) style.setProperty("--r", "0px");
    lit[i] = near;
   });
   request = still ? 0 : requestAnimationFrame(step);
  };
  const wake = () => { if (!request) { last = performance.now(); request = requestAnimationFrame(step); } };
  const move = (event: PointerEvent) => {
   if (!aim.r) { now.x = event.clientX; now.y = event.clientY; }
   aim.x = event.clientX; aim.y = event.clientY; aim.r = 330; wake();
  };
  const leave = () => { aim.r = 0; wake(); };
  element.addEventListener("pointermove", move);
  element.addEventListener("pointerleave", leave);
  return () => { cancelAnimationFrame(request); element.removeEventListener("pointermove", move); element.removeEventListener("pointerleave", leave); };
 }, []);

 return <section className="project-archive" id="projects" aria-labelledby="projects-heading">
  <header className="archive-heading"><span className="section-kicker">03 / {t("SELECTED WORK","PROJEK PILIHAN")}</span><h2 id="projects-heading">{t("The things I build.","Hasil yang saya bina.")}</h2><p>{t("Four projects. Built independently, from idea to working product.","Empat projek. Dibina sendiri, daripada idea hingga siap berfungsi.")}</p></header>
  <div className="chroma-grid" ref={grid}>{work.map(item => <a className="chroma-card" key={item.id} href={`#/projects/${item.id}`}>
   <span className="chroma-shot">
    <img src={`/images/projects/chroma/${item.id}-grey.webp`} width={1120} height={630} loading="lazy" alt={t(`${item.name} landing page`, `Landing page ${item.name}`)} draggable={false}/>
    <img className="chroma-ink" src={`/images/projects/chroma/${item.id}.webp`} width={1120} height={630} loading="lazy" alt="" draggable={false}/>
    <img className="chroma-colour" src={`/images/projects/chroma/${item.id}.webp`} width={1120} height={630} loading="lazy" alt="" draggable={false}/>
   </span>
   <span className="chroma-text"><strong>{item.name}</strong><span>{item[language]}</span><small>{item.stack}</small></span>
  </a>)}<span className="chroma-helmet" ref={helmet} aria-hidden="true"><img src="/images/helmet-hop.webp" width={218} height={260} alt="" draggable={false}/></span></div>
 </section>;
}
