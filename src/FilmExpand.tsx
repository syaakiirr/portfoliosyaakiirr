import { useEffect, useRef } from "react";
import type { MotionFilm } from "./motionFilms";
import "./film-expand.css";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

// The film grows from a framed preview to the full window while the page scrolls normally.
// Only transform and opacity change per frame; the stage is held in place by position: sticky.
export default function FilmExpand({ film, language, paused, onOpen }: { film: MotionFilm; language: "en" | "ms"; paused: boolean; onOpen: () => void }) {
  const t = (en: string, ms: string) => language === "en" ? en : ms;
  const track = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const stage = element.firstElementChild as HTMLElement;
    const part = (name: string) => stage.querySelector<HTMLElement>(`.film-expand-${name}`)!;
    const frame = part("frame"), shade = part("shade"), left = part("left"), right = part("right"), meta = part("meta"), watch = part("watch"), kicker = stage.querySelector<HTMLElement>(".motion-kicker")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let request = 0, last = -1, visible = false;

    const draw = () => {
      request = 0;
      if (reduced.matches) {
        if (last !== -2) [frame, shade, left, right, meta, watch, kicker].forEach(node => { node.style.removeProperty("transform"); node.style.removeProperty("opacity"); });
        last = -2;
        return;
      }
      const bounds = element.getBoundingClientRect();
      const raw = clamp(-bounds.top / Math.max(1, (bounds.height - stage.offsetHeight) * .82));
      if (Math.abs(raw - last) < .0005) return;
      last = raw;
      const grow = raw * raw * (3 - 2 * raw), start = innerWidth <= 760 ? .82 : .54, away = clamp(raw / .7);
      frame.style.transform = `scale(${start + (1 - start) * grow})`;
      shade.style.opacity = String(clamp((raw - .15) / .6));
      left.style.transform = `translate3d(${-away * 46}vw,0,0)`;
      right.style.transform = `translate3d(${away * 46}vw,0,0)`;
      left.style.opacity = right.style.opacity = String(1 - clamp((raw - .25) / .4));
      kicker.style.opacity = meta.style.opacity = String(1 - clamp(raw / .25));
      watch.style.opacity = String(clamp((raw - .72) / .2));
      watch.style.pointerEvents = raw > .8 ? "auto" : "none";
      watch.style.transform = `translate3d(0,${(1 - clamp((raw - .72) / .2)) * 16}px,0)`;
    };
    const ask = () => { if (visible && !request) request = requestAnimationFrame(draw); };
    const reset = () => { last = -1; visible = true; ask(); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; stage.classList.toggle("is-near", visible); ask(); }, { rootMargin: "20% 0px" });
    observer.observe(element);
    draw();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", reset);
    reduced.addEventListener("change", reset);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(request);
      removeEventListener("scroll", ask);
      removeEventListener("resize", reset);
      reduced.removeEventListener("change", reset);
    };
  }, []);

  // Muted preview. Nothing downloads until the stage is close, and reduced motion keeps the poster.
  useEffect(() => {
    const element = video.current;
    if (!element || paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.muted = true;
      // Start where the poster is, not on the film's blank first second.
      if (entry.isIntersecting && !element.played.length) element.currentTime = 6.95;
      if (entry.isIntersecting) element.play().catch(() => {});
      else element.pause();
    }, { rootMargin: "300px 0px" });
    observer.observe(element);
    return () => { observer.disconnect(); element.pause(); };
  }, [paused]);

  return <div className="film-expand" ref={track}>
    <div className="film-expand-stage">
      <div className="film-expand-shade" aria-hidden="true" />
      <div className="film-expand-grain" aria-hidden="true" />
      <div className="film-expand-title">
        <span className="motion-kicker">04 / {t("IN MOTION", "DALAM GERAKAN")}</span>
        <h2 id="motion-heading"><span className="film-expand-left">{t("Watch the", "Lihat karya")}</span> <span className="film-expand-right">{t("work move.", "bergerak.")}</span></h2>
      </div>
      <button type="button" className="film-expand-frame" onClick={onOpen} aria-haspopup="dialog"
        aria-label={t(`Watch ${film.title.en} with sound (${film.duration})`, `Tonton ${film.title.ms} dengan bunyi (${film.duration})`)}>
        <video ref={video} src={film.src} poster={film.poster} width={1600} height={900} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
      </button>
      <p className="film-expand-meta"><span>{film.title[language]} · {film.duration}</span><span className="film-expand-hint">{t("Scroll to open it up", "Scroll untuk besarkan")}</span></p>
      <button type="button" className="film-expand-watch" onClick={onOpen} aria-hidden="true" tabIndex={-1}><svg viewBox="0 0 24 24"><path d="M8 5.4v13.2L19 12 8 5.4Z" fill="currentColor" /></svg>{t("Watch with sound", "Tonton dengan bunyi")} · {film.duration}</button>
    </div>
  </div>;
}
