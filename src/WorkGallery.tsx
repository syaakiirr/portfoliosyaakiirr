import { useEffect, useRef, useState } from "react";
import "./perspective.css";

const screens = [
  { file: "socihr-orbit-home", project: "socihr", name: "SociHR", url: "socihr.onrender.com", detail: "People & engagement", tone: "violet" },
  { file: "traceoo-00-landing-1", project: "traceoo", name: "Traceoo", url: "traceoo.vercel.app", detail: "Facilities & follow-ups", tone: "sage" },
  { file: "fmdata-00-landing-1", project: "fm-data", name: "FM Data", url: "mf-facilitybank.netlify.app", detail: "Bank facilities", tone: "sand" },
  { file: "socihr-orbit-technology", project: "socihr", name: "SociHR", url: "socihr.onrender.com", detail: "Technology", tone: "violet" },
  { file: "traceoo-00-landing-2", project: "traceoo", name: "Traceoo", url: "traceoo.vercel.app", detail: "Landing page details", tone: "sage" },
  { file: "fmdata-00-landing-2", project: "fm-data", name: "FM Data", url: "mf-facilitybank.netlify.app", detail: "Landing page details", tone: "sand" },
  { file: "hasanah-00-home-1", project: "hasanah-gold", name: "Hasanah Gold", url: "hasanahgold.onrender.com", detail: "Gold jewellery store", tone: "rose" },
];
type Pose = { x: number; y: number; angle: number };
export default function WorkGallery({ language }: { language: "en" | "ms" }) {
  const t = (en: string, ms: string) => language === "en" ? en : ms;
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLAnchorElement | null)[]>([]);
  const [paused, setPaused] = useState(false);
  const [front, setFront] = useState(-1);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hovered = useRef(-1), focused = useRef(-1);
  const control = useRef({ paused: false, held: -1, shuffle: 0 });
  useEffect(() => () => { if (hoverTimer.current !== null) clearTimeout(hoverTimer.current); }, []);
  useEffect(() => {
    const area = stage.current;
    if (!area || !root.current) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let width = area.clientWidth, height = area.clientHeight, visible = false, raf = 0, last = 0, time = 0, shuffle = -1;
    const poses: Pose[] = screens.map(() => ({ x: 0, y: 0, angle: 0 }));
    let destinations: Pose[] = [];
    const choose = () => {
      const narrow = width < 480;
      const slots = narrow
        ? [[.25,.13],[.75,.16],[.27,.37],[.73,.40],[.25,.62],[.75,.65],[.50,.86]]
        : width < 900
          ? [[.25,.13],[.75,.15],[.27,.38],[.73,.40],[.25,.64],[.75,.66],[.50,.88]]
          : [[.17,.25],[.50,.23],[.83,.27],[.29,.50],[.72,.51],[.20,.75],[.65,.74]];
      // Keep randomized positions in separate lanes so each print stays reachable.
      const order = screens.map((_, i) => i);
      for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i],order[j]] = [order[j],order[i]]; }
      destinations = screens.map((_, i) => ({ x: (slots[order[i]][0] - .5) * width + (Math.random() - .5) * (narrow ? 12 : 42), y: (slots[order[i]][1] - .5) * height + (Math.random() - .5) * 22, angle: (Math.random() - .5) * 10 }));
    };
    const phases = screens.map(() => Math.random() * Math.PI * 2);
    const speeds = screens.map(() => .65 + Math.random() * .4);
    const resize = new ResizeObserver(() => { width = area.clientWidth; height = area.clientHeight; choose(); });
    resize.observe(area); choose();
    poses.forEach((p,i) => Object.assign(p,destinations[i]));
    const paint = (now: number) => {
      raf = visible ? requestAnimationFrame(paint) : 0;
      const dt = Math.min((now - last) / 1000,.05); last = now;
      if (!visible || document.hidden) return;
      const c = control.current;
      const reshuffle = c.shuffle !== shuffle;
      if (reshuffle) { if (shuffle >= 0) choose(); shuffle = c.shuffle; }
      if (!c.paused && !reduced.matches) time += dt;
      screens.forEach((_,i) => {
        const card = cards.current[i]; if (!card || c.held === i || (c.paused && !reshuffle)) return;
        const d = destinations[i], wave = time * speeds[i] + phases[i];
        const drift = reduced.matches ? 0 : width < 480 ? 9 : width < 900 ? 18 : 30;
        const target = { x:d.x + (Math.sin(wave) + Math.sin(wave * .43) * .25) * drift, y:d.y + Math.cos(wave * .83) * drift, angle:d.angle + Math.sin(wave * .71) * (reduced.matches ? 0 : 3.5) };
        const ease = reduced.matches || c.paused ? 1 : 1 - Math.exp(-dt * 3);
        const p = poses[i]; p.x += (target.x - p.x) * ease; p.y += (target.y - p.y) * ease; p.angle += (target.angle - p.angle) * ease;
        card.style.transform = `translate(-50%,-50%) translate3d(${p.x}px,${p.y}px,0) rotate(${p.angle}deg)`;
      });
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(paint); },{rootMargin:"100px"});
    observer.observe(root.current);
    return () => { cancelAnimationFrame(raf); resize.disconnect(); observer.disconnect(); };
  }, []);
  const cancelHover = () => {
    if (hoverTimer.current !== null) clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
  };
  const hold = (index: number) => {
    cancelHover();
    hovered.current = index;
    control.current.held = index;
    hoverTimer.current = setTimeout(() => {
      hoverTimer.current = null;
      if (hovered.current === index) setFront(index);
    }, 2000);
  };
  const release = () => {
    cancelHover();
    hovered.current = -1;
    control.current.held = focused.current;
    setFront(focused.current);
  };
  const focusCard = (index: number) => {
    focused.current = index;
    control.current.held = index;
    if (cards.current[index]?.matches(":focus-visible")) { cancelHover(); setFront(index); }
  };
  const blurCard = () => {
    focused.current = -1;
    control.current.held = hovered.current;
    if (hovered.current === -1) setFront(-1);
  };
  return <section className="perspective-gallery" id="gallery" ref={root} aria-labelledby="perspective-heading">
    <header className="perspective-heading"><div><span>05 / {t("SELECTED WORK", "HASIL PILIHAN")}</span><h2 id="perspective-heading">{t("A different perspective.", "Dari sudut berbeza.")}</h2></div><a href="#/gallery">{t("Explore gallery", "Teroka galeri")} <span aria-hidden="true">↗</span></a></header>
    <div className="perspective-stage" ref={stage}>
      <span className="perspective-watermark" aria-hidden="true">IN FRAME</span>
      {screens.map((screen,i) => <a key={screen.file} href={`#/projects/${screen.project}`} ref={el => {cards.current[i] = el;}} className={`perspective-card tone-${screen.tone}${front === i ? " is-front" : ""}`} onPointerEnter={event => { if (event.pointerType !== "touch") hold(i); }} onPointerLeave={release} onPointerCancel={release} onFocus={() => focusCard(i)} onBlur={blurCard} aria-label={`${screen.name}, ${screen.detail}: ${t("view project", "lihat projek")}`}>
        <div className="perspective-mount"><div className="perspective-browser"><span className="perspective-window-mark" aria-hidden="true">◦ ◦ ◦</span><span>{screen.url}</span><span aria-hidden="true">↗</span></div><div className="perspective-screen"><img src={`/images/projects/${screen.file}.png`} alt={`${screen.name} landing page`} loading="lazy" draggable={false}/></div></div>
      </a>)}
    </div>
    <footer className="perspective-footer"><p>{t("Four projects. Seven landing page views.", "Empat projek. Tujuh sudut landing page.")}</p><div><button onClick={() => {control.current.shuffle++;}}>{t("Shuffle views", "Susun semula")}</button><button aria-pressed={paused} onClick={() => { control.current.paused = !paused; setPaused(!paused); }}>{paused ? t("Resume motion", "Sambung gerakan") : t("Pause motion", "Jeda gerakan")}</button></div></footer>
  </section>;
}
