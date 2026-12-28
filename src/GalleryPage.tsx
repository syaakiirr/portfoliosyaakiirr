import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { projectLibrary } from "./projectLibrary";
import SiteNav from "./SiteNav";
import "./gallery-diary.css";

const landingCovers = new Set(["socihr-orbit-home", "traceoo-00-landing-1", "fmdata-00-landing-1", "hasanah-00-home-1"]);
// Lead with each project's landing hero, including the combined collection.
const frames = Array.from({ length: Math.max(...projectLibrary.map(p => p.screens.length)) }, (_, i) =>
  projectLibrary.flatMap(project => project.screens[i] ? [{ ...project.screens[i], project: project.id, name: project.name }] : [])
).flat().sort((a, b) => Number(landingCovers.has(b.file)) - Number(landingCovers.has(a.file)));
type Frame = typeof frames[number];
const random = (n: number) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

export default function GalleryPage({ language, onLanguage }: { language: "en" | "ms"; onLanguage: (value: "en" | "ms") => void }) {
  const t = (en: string, ms: string) => language === "en" ? en : ms;
  const [filter, setFilter] = useState("all");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [phase, setPhase] = useState<"stack" | "spread" | "settled">("stack");
  const [opened, setOpened] = useState<Frame | null>(null);
  const [width, setWidth] = useState(1400);
  const [height, setHeight] = useState(900);
  const [ratios, setRatios] = useState<Record<string, number>>({});
  const [camera, setCamera] = useState({ x: 0, y: 0, zoom: 1 });
  const [dragging, setDragging] = useState(false);
  const [failed, setFailed] = useState<Set<string>>(new Set());
  const stage = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const origin = useRef<DOMRect | null>(null);
  const focusAnimation = useRef<Animation | null>(null);
  const dealTimers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const lastFocus = useRef<HTMLElement | null>(null);
  const momentum = useRef({ raf: 0, vx: 0, vy: 0, x: 0, y: 0, time: 0 });
  const gesture = useRef({ x: 0, y: 0, cx: 0, cy: 0, moved: false, active: false });
  const items = useMemo(() => frames.filter(frame => filter === "all" || frame.project === filter), [filter]);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setPhase("settled"); return; }
    dealTimers.current = [setTimeout(() => setPhase("spread"), 860), setTimeout(() => setPhase("settled"), 3510)];
    return () => { dealTimers.current.forEach(clearTimeout); focusAnimation.current?.cancel(); };
  }, []);
  const narrow = width < 760;
  const layout = useMemo(() => {
    const cw = 176 * 1.01, ch = 176 * 1.24;
    const cells: { x: number; y: number; distance: number }[] = [];
    const clearWidth = narrow ? width - 30 : 540;
    const clearHeight = narrow ? 430 : 520;
    for (let row = -2; row * ch < Math.max(height * 1.5, 2200); row++) {
      for (let col = -2; col * cw < width * 1.6; col++) {
        const x = col * cw + (row % 2 ? cw / 2 : 0) + cw / 2;
        const y = row * ch + ch / 2 - ch * .18;
        if (x - cw * .35 < clearWidth && y - ch * .35 < clearHeight && x > -cw && y > -ch) continue;
        const seed = (row + 7) * 131 + (col + 11) * 17;
        cells.push({ x, y, distance: Math.hypot((x - width * .66) / width, (y - height * .48) / height) + random(seed) * .08 });
      }
    }
    cells.sort((a, b) => a.distance - b.distance);
    return items.map((frame, index) => {
      const seed = frames.indexOf(frame) + 1, cell = cells[index] || cells[cells.length - 1] || {x:width * .66,y:height * .48};
      const w = 176 * (.86 + random(seed * 9.3) * .3);
      const h = w / (ratios[frame.file] || 1.78);
      return { frame, w, h, x: cell.x + (random(seed * 3.1) - .5) * cw * .26 - w / 2,
        y: cell.y + (random(seed * 5.7) - .5) * ch * .24 - h / 2,
        angle: (random(seed * 13.7) - .5) * 10 };
    });
  }, [items, width, height, narrow, ratios]);
  const maxY = Math.max(...layout.map(p => p.y + p.h));
  const maxX = Math.max(...layout.map(p => p.x + p.w));
  const minX = Math.min(...layout.map(p => p.x));
  const minY = Math.min(...layout.map(p => p.y));
  const constrain = (x: number, y: number, zoom = camera.zoom) => ({
    x: clamp(x, Math.min(0, width - 140 - maxX * zoom), Math.max(0, 140 - minX * zoom)),
    y: clamp(y, Math.min(0, height - 140 - maxY * zoom), Math.max(0, 140 - minY * zoom)), zoom,
  });
  useEffect(() => () => cancelAnimationFrame(momentum.current.raf), []);
  useEffect(() => {
    const el = stage.current;
    if (!el || opened) return;
    const wheel = (event: WheelEvent) => {
      event.preventDefault();
      cancelAnimationFrame(momentum.current.raf);
      if (event.ctrlKey || event.metaKey) {
        setCamera(previous => {
          const zoom = clamp(previous.zoom * Math.exp(-event.deltaY * .01), .5, 1.6);
          return constrain(event.clientX - (event.clientX - previous.x) / previous.zoom * zoom, event.clientY - (event.clientY - previous.y) / previous.zoom * zoom, zoom);
        });
      } else setCamera(previous => constrain(previous.x - event.deltaX, previous.y - event.deltaY, previous.zoom));
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const el = stage.current;
    if (!el) return;
    const observer = new ResizeObserver(() => { setWidth(el.clientWidth); setHeight(el.clientHeight); });
    observer.observe(el);
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { observer.disconnect(); document.body.style.overflow = oldOverflow; };
  }, []);
  useEffect(() => {
    if (!opened) return;
    dialog.current?.showModal();
    const image = dialog.current?.querySelector<HTMLElement>(".table-original");
    if (image && origin.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const target = image.getBoundingClientRect(), from = origin.current;
      const transform = `translate(${from.x + from.width / 2 - target.x - target.width / 2}px,${from.y + from.height / 2 - target.y - target.height / 2}px) scale(${from.width / target.width})`;
      focusAnimation.current = image.animate([{transform}, {transform:"none"}], {duration:750,easing:"cubic-bezier(.22,.8,.25,1)",fill:"backwards"});
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [opened]);
  const open = (frame: Frame) => {
    cancelAnimationFrame(momentum.current.raf);
    lastFocus.current = document.activeElement as HTMLElement;
    origin.current = stage.current?.querySelector(`[data-print="${frame.file}"]`)?.getBoundingClientRect() || null;
    setOpened(frame);
  };
  const close = () => {
    focusAnimation.current?.cancel();
    const finish = () => { dialog.current?.close(); setOpened(null); lastFocus.current?.focus({ preventScroll: true }); };
    const image = dialog.current?.querySelector<HTMLElement>(".table-original");
    const from = opened ? stage.current?.querySelector(`[data-print="${opened.file}"]`)?.getBoundingClientRect() : null;
    if (!image || !from || matchMedia("(prefers-reduced-motion: reduce)").matches) { finish(); return; }
    const target = image.getBoundingClientRect();
    focusAnimation.current = image.animate([{transform:"none",opacity:1}, {transform:`translate(${from.x + from.width / 2 - target.x - target.width / 2}px,${from.y + from.height / 2 - target.y - target.height / 2}px) scale(${from.width / target.width})`,opacity:0}], {duration:520,easing:"cubic-bezier(.22,.8,.25,1)",fill:"forwards"});
    focusAnimation.current.onfinish = finish;
  };
  const changeFilter = (id: string) => {
    if (id === selectedFilter) return;
    dealTimers.current.forEach(clearTimeout);
    cancelAnimationFrame(momentum.current.raf);
    setSelectedFilter(id);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setFilter(id); setPhase("settled"); return; }
    setPhase("stack");
    dealTimers.current = [setTimeout(() => { setFilter(id); }, 560),setTimeout(() => setPhase("spread"), 640),setTimeout(() => setPhase("settled"), 3290)];
  };
  const zoomTo = (zoom: number) => {
    cancelAnimationFrame(momentum.current.raf);
    setCamera(previous => constrain(width / 2 - (width / 2 - previous.x) / previous.zoom * zoom, height / 2 - (height / 2 - previous.y) / previous.zoom * zoom, zoom));
  };
  const moveImage = (direction: number) => {
    if (!opened) return;
    origin.current = null;
    focusAnimation.current?.cancel();
    setOpened(items[(items.findIndex(item => item.file === opened.file) + direction + items.length) % items.length]);
  };
  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || (event.target as HTMLElement).closest("[data-table-ui]")) return;
    cancelAnimationFrame(momentum.current.raf);
    Object.assign(momentum.current, { vx: 0, vy: 0, x: event.clientX, y: event.clientY, time: performance.now() });
    gesture.current = { x: event.clientX, y: event.clientY, cx: camera.x, cy: camera.y, moved: false, active: true };
  };
  const drag = (event: PointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    if (!g.active) return;
    const dx = event.clientX - g.x, dy = event.clientY - g.y;
    const m = momentum.current, now = performance.now(), dt = Math.max(1, now - m.time);
    m.vx = (event.clientX - m.x) / dt * 16; m.vy = (event.clientY - m.y) / dt * 16;
    m.x = event.clientX; m.y = event.clientY; m.time = now;
    plane.current?.style.setProperty("--paper-sway", `${clamp((m.vx - m.vy * .4) * .2, -7, 7)}deg`);
    if (Math.hypot(dx, dy) > 7) { g.moved = true; setDragging(true); event.currentTarget.setPointerCapture(event.pointerId); }
    if (g.moved) setCamera(constrain(g.cx + dx, g.cy + dy));
  };
  const endDrag = () => {
    if (!gesture.current.active) return;
    gesture.current.active = false; setDragging(false);
    const m = momentum.current;
    if (!gesture.current.moved || performance.now() - m.time > 80 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { plane.current?.style.setProperty("--paper-sway", "0deg"); return; }
    const coast = () => {
      m.vx *= .93; m.vy *= .93;
      plane.current?.style.setProperty("--paper-sway", `${clamp((m.vx - m.vy * .4) * .2, -7, 7)}deg`);
      setCamera(previous => constrain(previous.x + m.vx, previous.y + m.vy, previous.zoom));
      if (Math.abs(m.vx) + Math.abs(m.vy) > .1) m.raf = requestAnimationFrame(coast);
    };
    m.raf = requestAnimationFrame(coast);
  };

  return <main className="light-table-page" id="top">
    <SiteNav language={language} onLanguage={onLanguage} current="gallery" className="gallery-site-nav" />
    <div ref={stage} className={`light-table phase-${phase} ${dragging ? "is-dragging" : ""}`} onPointerDown={startDrag} onPointerMove={drag} onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag}>
      <header className="table-intro" data-table-ui>
        <h1>{t("GALLERY", "GALERI")}</h1>
        <p>{t("Interfaces and the details in between, laid out on the table. Drag to move it, hover to lift a print, click to look closer.", "Antara muka dan perinciannya, disusun di atas meja. Seret untuk gerakkan, halakan kursor untuk angkat gambar, klik untuk lihat dekat.")}</p>
        <span className="table-instruction">{t("Drag to explore", "Seret untuk teroka")}</span>
        <div className="table-filters" role="group" aria-label={t("Filter by project", "Tapis mengikut projek")}>
          <button aria-pressed={selectedFilter === "all"} onClick={() => changeFilter("all")}>{t("All", "Semua")} <span>{frames.length}</span></button>
          {projectLibrary.map(project => <button key={project.id} aria-pressed={selectedFilter === project.id} onClick={() => changeFilter(project.id)}>{project.name}</button>)}
        </div>
      </header>
      <span className="table-count" data-table-ui aria-live="polite">{items.length} {t("FRAMES", "GAMBAR")}</span>
      <div ref={plane} className="table-plane" style={{ transform: `translate3d(${camera.x}px,${camera.y}px,0) scale(${camera.zoom})` }}>
        {layout.map(({ frame, x, y, w, h, angle }, index) => <div key={frame.file} className="table-print-position" style={{ width: w, height: h, transform: phase === "stack" ? `translate3d(${(width * .66 - camera.x) / camera.zoom - w / 2 + (random(index * 2.3) - .5) * 16}px,${(height * .48 - camera.y) / camera.zoom - h / 2 + (random(index * 4.1) - .5) * 16}px,0) scale(.94)` : `translate3d(${x}px,${y}px,0)`, "--tilt": `${phase === "stack" ? (random(index * 7.7) - .5) * 22 : angle}deg`, "--delay": `${phase === "spread" ? index * Math.min(45, 1500 / items.length) : 0}ms` } as CSSProperties}>
          <button data-print={frame.file} className="table-print" aria-label={`${frame.name}: ${frame[language]}. ${t("Open full image", "Buka gambar penuh")}`}
            onFocus={event => { if (event.currentTarget.matches(":focus-visible")) setCamera(constrain(width * .7 - (x + w / 2) * camera.zoom, height * .6 - y * camera.zoom)); }}
            onClick={event => { if (gesture.current.moved && event.detail !== 0) { gesture.current.moved = false; return; } open(frame); }}>
            {failed.has(frame.file) ? <span className="table-image-error">{t("Image unavailable", "Gambar tidak tersedia")}<small>{frame[language]}</small></span> : <img src={`/images/projects/${frame.file}.png`} alt={frame[language]} draggable={false} decoding="async" loading={index < 16 ? "eager" : "lazy"} onLoad={event => { const image = event.currentTarget; const ratio = image.naturalWidth / image.naturalHeight; if (ratio > 0) setRatios(old => old[frame.file] === ratio ? old : { ...old, [frame.file]: ratio }); }} onError={() => setFailed(old => new Set(old).add(frame.file))} />}
            <span className="table-print-label">{String(index + 1).padStart(2, "0")} · {frame.name} · {frame[language]}</span>
          </button>
        </div>)}
      </div>
      <div className="table-tools" data-table-ui>
        <button aria-label={t("Zoom out", "Zum keluar")} disabled={camera.zoom <= .5} onClick={() => zoomTo([1.4,1.2,1,.8,.65,.5].find(value => value < camera.zoom - .001) || .5)}>−</button>
        <button className="table-reset" aria-label={t("Reset view", "Set semula")} onClick={() => setCamera({ x: 0, y: 0, zoom: 1 })}>{Math.round(camera.zoom * 100)}%</button>
        <button aria-label={t("Zoom in", "Zum masuk")} disabled={camera.zoom >= 1.6} onClick={() => zoomTo([.65,.8,1,1.2,1.4,1.6].find(value => value > camera.zoom + .001) || 1.6)}>+</button>
      </div>
      <div className="table-bottom-fade" />
    </div>
    <dialog ref={dialog} className="table-lightbox" aria-label={t("Full image", "Gambar penuh")} onCancel={event => { event.preventDefault(); close(); }} onClick={event => { if (event.target === event.currentTarget) close(); }} onKeyDown={event => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); moveImage(event.key === "ArrowLeft" ? -1 : 1); } }}>
      {opened && <><header><span>{opened.name}<small>{opened[language]}</small></span><button autoFocus onClick={close} aria-label={t("Close image", "Tutup gambar")}>×</button></header>
        <div className="table-original" key={opened.file}><img src={`/images/projects/${opened.file}.png`} alt={opened[language]} /></div>
        <footer><button onClick={() => moveImage(-1)} aria-label={t("Previous image", "Gambar sebelumnya")}>←</button><span aria-live="polite">{items.findIndex(item => item.file === opened.file) + 1} / {items.length}</span><button onClick={() => moveImage(1)} aria-label={t("Next image", "Gambar seterusnya")}>→</button></footer></>}
    </dialog>
  </main>;
}
