import { useEffect } from "react";
import "./motion.css";

type Entrance = "title" | "left" | "right" | "image" | "folder" | "rise" | "section";

const entrances: [string, Entrance, number][] = [
  [".profile-note, .project-archive, .perspective-gallery, .closing-note", "section", 0],
  [".perspective-heading h2", "title", 60],
  [".perspective-heading > a, .perspective-footer", "rise", 90],
  [".profile-note-identity", "left", 0],
  [".profile-note-intro, .profile-note-description", "rise", 70],
  [".profile-note-details, .profile-note-tools, .profile-note-contact", "rise", 70],
  [".services-heading h2, .services-heading p", "title", 90],
  [".dossier-heading h2", "title", 0],
  [".dossier-portrait", "image", 0],
  [".dossier-lead, .dossier-description", "rise", 80],
  [".dossier-facts > div", "left", 80],
  [".dossier-work-link, .dossier-contact", "rise", 0],
  [".about-topline, .about-bottomline", "left", 60],
  [".about-copy .section-kicker, .about-contact .section-kicker", "rise", 0],
  [".about-copy h2, .about-contact h2, .archive-heading h2, .orbit-header h2, .project-page-intro h1", "title", 70],
  [".about-copy p", "left", 100],
  [".about-contact p, .contact-buttons a", "right", 90],
  [".about-portrait", "image", 0],
  [".archive-heading .section-kicker, .archive-heading p, .project-page-intro p", "rise", 80],
  [".folder-project", "folder", 140],
  [".demo-disclosure, .archive-hint, .orbit-header > a, .orbit-footer, .orbit-note", "rise", 70],
  [".project-directory a, .collection-heading", "left", 90],
  [".collection-screens figure", "image", 80],
];

function frames(kind: Entrance): Keyframe[] {
  const end = { opacity: 1, transform: "none", clipPath: "inset(0 0 0 0)" };
  switch (kind) {
    case "section": return [{ opacity:.55, transform:"translateY(36px)", clipPath:"inset(24px 0 0 0 round 24px)" }, end];
    case "title": return [{ opacity: 0, transform: "translateY(14px)" }, end];
    case "left": return [{ opacity: 0, transform: "translateX(-12px)" }, end];
    case "right": return [{ opacity: 0, transform: "translateX(12px)" }, end];
    case "image": return [{ opacity: 0, transform: "translateY(18px) scale(.985)" }, end];
    case "folder": return [{ opacity: 0, transform: "translateY(24px)" }, end];
    default: return [{ opacity: 0, transform: "translateY(16px)" }, end];
  }
}

export default function usePageMotion(projectPage: string) {
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Map<Element, Animation>();
    const targets = new Map<Element, { kind: Entrance; delay: number }>();
    const root = document.documentElement;
    // A property on the root would restyle the whole page on every scroll frame, so the bar is its own element.
    const bar = document.createElement("div");
    bar.className = "page-progress";
    document.body.append(bar);
    let frame = 0;
    let observer: IntersectionObserver | undefined;
    const portrait = document.querySelector<HTMLElement>(".about-portrait img");
    const hero = document.querySelector<HTMLElement>(".hero-stage");
    const heroContent = hero?.querySelector<HTMLElement>(".hero-middle");
    const heroPortrait = hero?.querySelector<HTMLElement>(".portrait-scene");

    const update = () => {
      frame = 0;
      const range = root.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0})`;
      if (hero?.classList.contains("is-ready") && !preference.matches) {
        const bounds = hero.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, -bounds.top / Math.max(1,bounds.height)));
        if (heroContent) { heroContent.style.translate = `0 ${progress * 45}px`; heroContent.style.opacity = String(1 - progress * .75); }
        if (heroPortrait) heroPortrait.style.translate = `0 ${progress * 70}px`;
      } else {
        heroContent?.style.removeProperty("translate"); heroContent?.style.removeProperty("opacity"); heroPortrait?.style.removeProperty("translate");
      }
      if (portrait && !preference.matches && window.innerWidth > 700) {
        const bounds = portrait.parentElement!.getBoundingClientRect();
        if (bounds.bottom > 0 && bounds.top < window.innerHeight) {
          const offset = (window.innerHeight / 2 - bounds.top - bounds.height / 2) * .045;
          portrait.style.setProperty("--portrait-drift", `${Math.max(-16, Math.min(16, offset))}px`);
        }
      } else portrait?.style.removeProperty("--portrait-drift");
    };
    const requestUpdate = () => { if (!frame) frame = requestAnimationFrame(update); };
    const finishFocused = (event: FocusEvent) => {
      if (!(event.target instanceof Node)) return;
      for (const [element, animation] of animations) {
        if (element.contains(event.target)) animation.finish();
      }
    };
    const setup = () => {
      observer?.disconnect();
      animations.forEach(animation => animation.cancel());
      animations.clear();
      targets.clear();
      if (!preference.matches) {
        observer = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const config = targets.get(entry.target);
            if (!config) continue;
            observer?.unobserve(entry.target);
            if (entry.target.contains(document.activeElement)) continue;
            const animation = entry.target.animate(frames(config.kind), {
              duration: config.kind === "section" ? 1100 : config.kind === "image" || config.kind === "folder" ? 1000 : 780,
              delay: config.delay,
              easing: "cubic-bezier(.16,1,.3,1)",
              fill: "backwards",
            });
            animations.set(entry.target, animation);
            animation.onfinish = () => { animations.delete(entry.target); };
          }
        }, { threshold: 0, rootMargin: "0px 0px -24px 0px" });
        entrances.forEach(([selector, kind, stagger]) => {
          document.querySelectorAll(selector).forEach((element, index) => {
            targets.set(element, { kind, delay: Math.min(index % 3 * stagger, 240) });
            observer!.observe(element);
          });
        });
      }
      requestUpdate();
    };
    setup();
    const resize = new ResizeObserver(requestUpdate);
    resize.observe(document.body);
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    document.addEventListener("focusin", finishFocused);
    preference.addEventListener("change", setup);
    return () => {
      observer?.disconnect();
      resize.disconnect();
      animations.forEach(animation => animation.cancel());
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      document.removeEventListener("focusin", finishFocused);
      preference.removeEventListener("change", setup);
      portrait?.style.removeProperty("--portrait-drift");
      heroContent?.style.removeProperty("translate"); heroContent?.style.removeProperty("opacity"); heroPortrait?.style.removeProperty("translate");
      bar.remove();
    };
  }, [projectPage]);
}
