import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import "./portfolio-transitions.css";

type Transition = { finished: Promise<void>; skipTransition: () => void };
type TransitionDocument = Document & { startViewTransition?: (update: () => void) => Transition };
const page = (hash: string) => hash.startsWith("#/") ? hash : "home";

export default function useRouteTransition() {
  const [route, commit] = useState(() => location.hash.startsWith("#/") ? location.hash : "");
  const current = useRef(route), transition = useRef<Transition | null>(null);
  const fallback = useRef<Animation | null>(null), frame = useRef(0), sequence = useRef(0);
  useEffect(() => () => { sequence.current++; transition.current?.skipTransition(); fallback.current?.cancel(); cancelAnimationFrame(frame.current); }, []);
  const navigate = useCallback((next: string) => {
    const changedPage = page(next) !== page(current.current);
    current.current = next;
    const ticket = ++sequence.current;
    transition.current?.skipTransition();
    fallback.current?.cancel(); cancelAnimationFrame(frame.current);
    const update = () => {
      if (ticket !== sequence.current) return;
      flushSync(() => commit(next));
      if (next.startsWith("#/") || !next || next === "#top") window.scrollTo({ top:0, behavior:"instant" });
    };
    if (!changedPage || matchMedia("(prefers-reduced-motion: reduce)").matches) { commit(next); return; }
    const doc = document as TransitionDocument;
    if (doc.startViewTransition) {
      try {
        const active = doc.startViewTransition(update);
        transition.current = active;
        void active.finished.catch(() => {}).finally(() => { if (transition.current === active) transition.current = null; });
        return;
      } catch { /* A browser may refuse a snapshot while another view is being captured. */ }
    }
    update();
    frame.current = requestAnimationFrame(() => {
      const content = document.getElementById("root");
      if (content) fallback.current = content.animate([{ opacity:0, translate:"0 18px" },{ opacity:1, translate:"0 0" }],{ duration:550,easing:"cubic-bezier(.22,1,.36,1)" });
    });
  }, []);
  return {route,navigate};
}
