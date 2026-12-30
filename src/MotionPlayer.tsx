import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { MotionFilm } from "./motionFilms";
import "./motion-player.css";

const clock = (value: number) => {
  if (!Number.isFinite(value) || value < 0) return "0:00";
  const total = Math.floor(value);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
};

export default function MotionPlayer({ film, language, autoPlay = false, startMuted = true }: { film: MotionFilm; language: "en" | "ms"; autoPlay?: boolean; startMuted?: boolean }) {
  const t = (en: string, ms: string) => language === "en" ? en : ms;
  const video = useRef<HTMLVideoElement>(null);
  const shell = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(startMuted);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(film.seconds);
  const [buffering, setBuffering] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const play = () => {
    const element = video.current;
    if (!element) return;
    element.play().catch(() => setPlaying(false));
  };
  const toggle = () => {
    const element = video.current;
    if (!element) return;
    if (element.paused) play();
    else element.pause();
  };

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    element.muted = muted;
  }, [muted]);

  useEffect(() => {
    if (!autoPlay) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    play();
  }, [autoPlay]);

  useEffect(() => {
    const element = video.current, target = shell.current;
    if (!element || !target) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !element.paused) element.pause();
    }, { threshold: 0.25 });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => setFullscreen(document.fullscreenElement === shell.current);
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, []);

  const progress = length ? Math.min(100, Math.max(0, (time / length) * 100)) : 0;

  return <div ref={shell} className={`motion-player is-${film.orientation}${playing ? " is-playing" : ""}${buffering ? " is-buffering" : ""}`}>
    <div className="motion-screen">
      <video ref={video} src={film.src} poster={film.poster} preload="none" playsInline muted={muted} loop
        aria-label={`${film.project}: ${film.title[language]}`}
        onClick={toggle}
        onLoadedMetadata={event => { const value = event.currentTarget.duration; if (Number.isFinite(value)) setLength(value); }}
        onDurationChange={event => { const value = event.currentTarget.duration; if (Number.isFinite(value)) setLength(value); }}
        onTimeUpdate={event => setTime(event.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => { setPlaying(false); setBuffering(false); }}
        onWaiting={() => setBuffering(true)}
        onPlaying={() => { setBuffering(false); setPlaying(true); }}
        onCanPlay={() => setBuffering(false)} />
      <button type="button" className="motion-center" onClick={toggle} aria-label={playing ? t("Pause film", "Jeda filem") : t("Play film", "Main filem")}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.4v13.2L19 12 8 5.4Z" fill="currentColor" /></svg>
      </button>
      {buffering && <span className="motion-loading" role="status">{t("Loading film", "Memuatkan filem")}</span>}
      <div className="motion-bar">
        <button type="button" className="motion-toggle" onClick={toggle} aria-label={playing ? t("Pause film", "Jeda filem") : t("Play film", "Main filem")}>
          {playing
            ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.4v14H7zM13.6 5H17v14h-3.4z" fill="currentColor" /></svg>
            : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.4v13.2L19 12 8 5.4Z" fill="currentColor" /></svg>}
        </button>
        <input className="motion-scrub" type="range" min={0} max={length || film.seconds} step={0.1} value={Math.min(time, length || film.seconds)}
          style={{ "--motion-progress": `${progress}%` } as CSSProperties}
          onChange={event => { const element = video.current; if (!element) return; const value = Number(event.target.value); element.currentTime = value; setTime(value); }}
          aria-label={t("Seek through the film", "Cari dalam filem")}
          aria-valuetext={`${clock(time)} / ${clock(length)}`} />
        <span className="motion-clock"><span className="sr-only">{t("Time", "Masa")}</span>{clock(time)} <span aria-hidden="true">/</span> {clock(length)}</span>
        {film.sound && <button type="button" className="motion-mute" onClick={() => setMuted(value => !value)} aria-label={muted ? t("Turn sound on", "Hidupkan bunyi") : t("Mute sound", "Senyapkan bunyi")} aria-pressed={!muted}>
          {muted
            ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.2L12 5.4v13.2L7.2 14.5H4V9.5Z" fill="currentColor" /><path d="m15.5 9.5 5 5m0-5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.2L12 5.4v13.2L7.2 14.5H4V9.5Z" fill="currentColor" /><path d="M15.6 9.2a4 4 0 0 1 0 5.6M18.2 6.8a7.4 7.4 0 0 1 0 10.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>}
        </button>}
        <button type="button" className="motion-fullscreen" onClick={() => {
          if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
          else shell.current?.requestFullscreen?.().catch(() => {});
        }} aria-label={fullscreen ? t("Exit full screen", "Keluar skrin penuh") : t("Full screen", "Skrin penuh")}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {fullscreen
              ? <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              : <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}
          </svg>
        </button>
      </div>
    </div>
  </div>;
}
