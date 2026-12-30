import { useEffect, useRef, useState } from "react";
import { motionFilms, portfolioFilm } from "./motionFilms";
import MotionPlayer from "./MotionPlayer";
import FilmExpand from "./FilmExpand";
import "./motion-reel.css";

export default function MotionReel({ language }: { language: "en" | "ms" }) {
  const t = (en: string, ms: string) => language === "en" ? en : ms;
  const [open, setOpen] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const previews = useRef<(HTMLVideoElement | null)[]>([]);
  const film = open ? [portfolioFilm, ...motionFilms].find(item => item.id === open) : undefined;

  // Nothing downloads until a preview is about to scroll into view; the poster stands in before that.
  useEffect(() => {
    if (open) return;
    const observer = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
      const video = target as HTMLVideoElement;
      video.muted = true;
      if (isIntersecting) video.play().catch(() => {});
      else video.pause();
    }), { rootMargin: "400px 0px" });
    const videos = previews.current.filter(video => video !== null);
    videos.forEach(video => observer.observe(video));
    return () => { observer.disconnect(); videos.forEach(video => video.pause()); };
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
    <FilmExpand film={portfolioFilm} language={language} paused={open !== null} onOpen={() => setOpen(portfolioFilm.id)} />
    <div className="motion-reel-inner">
      <header className="motion-reel-head">
        <h3>{t("One film for each project.", "Satu filem untuk setiap projek.")}</h3>
        <p>{t("Short films built alongside the projects. Three follow a system from the first record to the report. One steps inside a gold store.", "Filem pendek yang dibina bersama projek. Tiga mengikut sistem daripada rekod pertama hingga laporan. Satu lagi masuk ke dalam sebuah kedai emas.")}</p>
      </header>
      <div className="motion-reel-grid">
        {motionFilms.map((item, index) => <article className={`motion-card is-${item.orientation}`} key={item.id}>
          <button type="button" className="motion-card-trigger" aria-haspopup="dialog" onClick={() => setOpen(item.id)}
            aria-label={t(`Watch ${item.project}, ${item.title.en} (${item.duration})`, `Tonton ${item.project}, ${item.title.ms} (${item.duration})`)}>
            <span className="motion-card-frame">
              <video ref={element => { previews.current[index] = element; }} src={item.src} poster={item.poster} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
              <span className="motion-card-time" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.4v13.2L19 12 8 5.4Z" fill="currentColor" /></svg>{item.duration}</span>
            </span>
          </button>
          <div className="motion-card-caption">
            <span className="motion-card-project">{item.project}</span>
            <h4>{item.title[language]}</h4>
            <p>{item.note[language]}</p>
            <div className="motion-card-foot">
              <a className="frame-button" href={`#/projects/${item.projectId}`} aria-label={`${item.project}: ${t("See how I built it", "Lihat cara saya bina")}`}>{t("See how I built it", "Lihat cara saya bina")}</a>
              {item.credit && <p className="motion-credit">{item.credit[language]}</p>}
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
        <MotionPlayer film={film} language={language} autoPlay startMuted={film !== portfolioFilm} />
        <div className="motion-dialog-caption">
          <div><h3 id="motion-dialog-title">{film.title[language]}</h3><p>{film.note[language]}</p>{film.credit && <p className="motion-credit">{film.credit[language]}</p>}</div>
          {film.projectId && <a className="frame-button" href={`#/projects/${film.projectId}`} onClick={() => setOpen(null)}>{t("See how I built it", "Lihat cara saya bina")}</a>}
        </div>
      </div>}
    </dialog>
  </section>;
}
