import { memo, useEffect, useRef, useState, type CSSProperties } from "react";
import "./rotating-text.css";

// Words that roll over one another letter by letter, after React Bits' Rotating Text.
// They run through once (under five seconds) each time the heading comes into view, then rest on `current`.
export default memo(function RotatingText({ words, current }: { words: string[]; current: number }) {
  const root = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(current);
  const [from, setFrom] = useState(-1);
  const now = useRef(current);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const show = (index: number) => { if (index === now.current) return; setFrom(now.current); now.current = index; setShown(index); };
  const stop = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const target = useRef(current);

  useEffect(() => { target.current = current; stop(); show(current); }, [current]);
  useEffect(() => {
    const element = root.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      stop();
      if (!entry.isIntersecting) return;
      words.forEach((_, i) => timers.current.push(setTimeout(() => show((target.current + i + 1) % words.length), 700 + i * Math.min(1400, 4000 / (words.length - 1)))));
    }, { threshold: .8, rootMargin: "0px 0px -12% 0px" });
    observer.observe(element);
    return () => { observer.disconnect(); stop(); };
  }, [words.length]);

  const letters = (word: string) => [...word].map((letter, i) => <span key={i} style={{ "--i": i } as CSSProperties}>{letter === " " ? "\u00a0" : letter}</span>);
  return <span className="rotating" ref={root}>
    {/* Every word holds the same grid cell, so the widest one sets the size and nothing below moves. */}
    {words.map((word, i) => <span key={word} aria-hidden={i !== shown} className={`rotating-word${i === shown ? " is-in" : i === from ? " is-out" : ""}`}><span className="sr-only">{word}</span><span aria-hidden="true">{letters(word)}</span></span>)}
  </span>;
});
