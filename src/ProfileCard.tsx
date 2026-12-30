import { useEffect, useRef } from "react";
import "./profile-card.css";

// Tilting foil card, after React Bits' Profile Card. Rewritten without backdrop blur or stacked filters,
// and it only runs while the pointer is on it.
export default function ProfileCard({ role, place }: { role: string; place: string }) {
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = card.current;
    if (!element) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const now = { x: 0, y: 0, on: 0 }, aim = { x: 0, y: 0, on: 0 };
    let request = 0, last = 0, ease = 9, greeted = false, touch: number | null = null;

    const write = () => {
      const turn = reduced.matches ? 0 : 1, set = (name: string, value: string) => element.style.setProperty(name, value);
      set("--turn-x", `${(-now.y * 10 * turn).toFixed(2)}deg`); set("--turn-y", `${(now.x * 12 * turn).toFixed(2)}deg`);
      set("--drift-x", `${(now.x * 7 * turn).toFixed(1)}px`); set("--drift-y", `${(now.y * 5 * turn).toFixed(1)}px`);
      set("--foil-x", `${(50 + now.x * 38).toFixed(1)}%`); set("--foil-y", `${(50 + now.y * 38).toFixed(1)}%`);
      set("--on", now.on.toFixed(3));
    };
    const step = (time: number) => {
      const k = 1 - Math.exp(-Math.min(.05, (time - last) / 1000) * ease);
      last = time;
      let moving = false;
      for (const key of ["x", "y", "on"] as const) { now[key] += (aim[key] - now[key]) * k; if (Math.abs(aim[key] - now[key]) > .002) moving = true; else now[key] = aim[key]; }
      write();
      request = moving ? requestAnimationFrame(step) : 0;
    };
    const wake = () => { if (!request) { last = performance.now(); request = requestAnimationFrame(step); } };
    const follow = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerId !== touch) return;
      const bounds = element.getBoundingClientRect(), limit = (value: number) => Math.min(1, Math.max(-1, value));
      aim.x = limit((event.clientX - bounds.left) / bounds.width * 2 - 1); aim.y = limit((event.clientY - bounds.top) / bounds.height * 2 - 1); aim.on = 1; ease = 9; wake();
    };
    const press = (event: PointerEvent) => { if (event.pointerType !== "mouse") { touch = event.pointerId; follow(event); } };
    const rest = () => { touch = null; aim.x = aim.y = aim.on = 0; ease = 5; wake(); };

    // One slow turn on arrival, so visitors see that the card reacts.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || greeted) return;
      greeted = true; observer.disconnect();
      if (reduced.matches || aim.on) return;
      now.x = .9; now.y = -.5; now.on = 1; aim.x = aim.y = aim.on = 0; ease = 1.9; wake();
    }, { threshold: .55 });
    observer.observe(element);
    write();
    element.addEventListener("pointerenter", follow); element.addEventListener("pointermove", follow); element.addEventListener("pointerdown", press);
    for (const name of ["pointerleave", "pointerup", "pointercancel"] as const) element.addEventListener(name, rest);
    return () => {
      observer.disconnect(); cancelAnimationFrame(request);
      element.removeEventListener("pointerenter", follow); element.removeEventListener("pointermove", follow); element.removeEventListener("pointerdown", press);
      for (const name of ["pointerleave", "pointerup", "pointercancel"] as const) element.removeEventListener(name, rest);
    };
  }, []);

  return <div className="foil-card" ref={card}>
    <div className="foil-card-body">
      <div className="foil-card-tile">
        <span className="foil-card-foil" aria-hidden="true" />
        <img src="/images/syakir-clean-v2.webp" alt="Muhammad Syakir" width={1086} height={1448} loading="lazy" draggable={false} />
        <span className="foil-card-light" aria-hidden="true" />
        <p className="foil-card-name"><strong>Muhammad Syakir</strong><span>{role}</span></p>
      </div>
      <p className="foil-card-foot"><img src="/images/syakir-helmet.webp" alt="" width={1086} height={1448} loading="lazy" draggable={false} /><strong>@syaakiirr</strong><span>{place}</span></p>
    </div>
  </div>;
}
