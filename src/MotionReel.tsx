import { useEffect, useRef, useState } from "react";
import { motionFilms } from "./motionFilms";
import MotionPlayer from "./MotionPlayer";
import "./motion-reel.css";

export default function MotionReel({ language }: { language: "en" | "ms" }) {
  const t = (en: string, ms: string) => language === "en" ? en : ms;
  const [open, setOpen] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const previews = useRef<(HTMLVideoElement | null)[]>([]);
  const film = open ? motionFilms.find(item => item.id === open) : undefined;

  useEffect(() => {
    previews.current.forEach(video => {
      if (!video) return;
      video.muted = true;
      video.play().catch(() => {});
    });
  }, []);

  useEffect(() => {
    previews.current.forEach(video => {
      if (!video) return;
      if (open) video.pause();
      else video.play().catch(() => {});
    });
  }, [open]);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (film && !element.open) element.showModal();
    else if (!film && element.open) element.close();
  }, [film]);

  useEffect(() => {
    if (!film) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [film]);

  return <section className="motion-reel" id="motion" aria-labelledby="motion-heading">
    <div className="motion-reel-inner">
      <header className="motion-reel-head">
        <span className="motion-kicker">03 / {t("IN MOTION", "DALAM GERAKAN")}</span>
        <h2 id="motion-heading">{t("Watch the systems move.", "Lihat sistem bergerak.")}</h2>
        <p>{t("Three short films built alongside the systems. Each one follows the interface in motion, from the first record to the report.", "Tiga filem pendek yang dibina bersama sistem. Setiap satu mengikut antara muka dalam gerakan, daripada rekod pertama hingga laporan.")}</p>
      </header>
      <div className="motion-reel-grid">
        {motionFilms.map((item, index) => <article className={`motion-card is-${item.orientation}`} key={item.id}>
          <button type="button" className="motion-card-trigger" aria-haspopup="dialog" onClick={() => setOpen(item.id)}
            aria-label={t(`Watch ${item.project}, ${item.title.en} (${item.duration})`, `Tonton ${item.project}, ${item.title.ms} (${item.duration})`)}>
            <span className="motion-card-frame">
              <video ref={element => { previews.current[index] = element; }} src={item.src} poster={item.poster} autoPlay muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} />
              <span className="motion-card-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.4v13.2L19 12 8 5.4Z" fill="currentColor" /></svg></span>
            </span>
          </button>
          <div className="motion-card-caption">
            <span className="motion-card-index">{String(index + 1).padStart(2, "0")} / {item.project} · {item.duration}</span>
            <h3>{item.title[language]}</h3>
            <p>{item.note[language]}</p>
            <div className="motion-card-links">
              <button type="button" onClick={() => setOpen(item.id)} aria-haspopup="dialog">{t("Watch the film", "Tonton filem")}</button>
              <a href={`#/projects/${item.projectId}`}>{t("Open the case study", "Buka kajian kes")} <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </article>)}
      </div>
    </div>
    <dialog ref={dialog} className={`motion-dialog${film ? ` is-${film.orientation}` : ""}`} aria-labelledby="motion-dialog-title"
      onCancel={event => { event.preventDefault(); setOpen(null); }} onClose={() => setOpen(null)}
      onClick={event => { if (event.target === event.currentTarget) setOpen(null); }}>
      {film && <div className="motion-dialog-inner">
        <div className="motion-dialog-top"><span>{film.project} / {t("MOTION FILM", "FILEM GERAKAN")}</span><button type="button" onClick={() => setOpen(null)} aria-label={t("Close film", "Tutup filem")}>{t("Close", "Tutup")} <span aria-hidden="true">×</span></button></div>
        <MotionPlayer film={film} language={language} autoPlay />
        <div className="motion-dialog-caption">
          <div><h3 id="motion-dialog-title">{film.title[language]}</h3><p>{film.note[language]}</p></div>
          <a href={`#/projects/${film.projectId}`} onClick={() => setOpen(null)}>{t("Open the case study", "Buka kajian kes")} <span aria-hidden="true">→</span></a>
        </div>
      </div>}
    </dialog>
  </section>;
}
