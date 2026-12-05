"use client";

import { useEffect, useRef } from "react";

/**
 * Auto-scrolling, seamless, right → left carousel. It always drifts on its own; to move it by hand:
 *  - grab a card and drag it left or right (or swipe on touch), with a little momentum
 *  - ← / → buttons and arrow keys
 * A plain click (no drag) is left to the card itself, e.g. to open the full review.
 * The mouse wheel is never captured, so the page scrolls normally over the cards.
 * `children` are the cards; they are rendered twice so the loop has no seam.
 */
export function Marquee({ children, speed = 36, label }: { children: React.ReactNode; speed?: number; label: string }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const group = useRef<HTMLUListElement>(null);
  const api = useRef<{ nudge: (dir: 1 | -1) => void }>({ nudge: () => {} });

  useEffect(() => {
    const vp = viewport.current!;
    const el = track.current!;
    const g = group.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // x is the track's translateX, kept in [-W, 0] where W = width of one set of cards
    const st = { x: 0, w: 0, v: 0, down: false, drag: false, lastX: 0, lastT: 0, moved: 0, id: 0 };

    const measure = () => {
      const first = st.w === 0;
      st.w = g.getBoundingClientRect().width;
      if (first) st.x = 0;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(g);

    const wrap = () => {
      if (st.w <= 0) return;
      while (st.x > 0) st.x -= st.w;
      while (st.x < -st.w) st.x += st.w;
    };

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!st.drag) {
        if (Math.abs(st.v) > 1) {
          st.x += st.v * dt;
          st.v *= Math.pow(0.04, dt); // momentum decay
        } else {
          st.v = 0;
          if (!reduce) st.x -= speed * dt;
        }
      }
      wrap();
      el.style.transform = `translate3d(${st.x.toFixed(2)}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // ----- pointer: grab a card and drag / swipe it
    const DRAG_START = 6; // px of movement before a press counts as a drag rather than a click
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      const t = e.target as Element;
      if (!t.closest("li") || t.closest("button, a")) return; // only the cards themselves are grabbable
      st.down = true;
      st.moved = 0;
      st.id = e.pointerId;
      st.lastX = e.clientX;
      st.lastT = performance.now();
    };
    const onMove = (e: PointerEvent) => {
      if (!st.down) return;
      const now = performance.now();
      const dx = e.clientX - st.lastX;
      const dt = Math.max((now - st.lastT) / 1000, 0.001);
      st.moved += Math.abs(dx);
      st.lastX = e.clientX;
      st.lastT = now;
      if (!st.drag) {
        if (st.moved < DRAG_START) return;
        // Now it's a drag: capture the pointer (this also stops the card's click from firing).
        st.drag = true;
        st.v = 0;
        vp.setPointerCapture(st.id);
        vp.toggleAttribute("data-dragging", true);
      }
      st.x += dx;
      st.v = 0.6 * st.v + 0.4 * (dx / dt); // smoothed release velocity
    };
    const onUp = () => {
      st.down = false;
      if (!st.drag) return; // a plain click: let the card handle it
      st.drag = false;
      if (performance.now() - st.lastT > 80) st.v = 0; // paused before release → no fling
      st.v = Math.max(-2500, Math.min(2500, st.v));
      if (vp.hasPointerCapture(st.id)) vp.releasePointerCapture(st.id);
      vp.toggleAttribute("data-dragging", false);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") api.current.nudge(1);
      if (e.key === "ArrowRight") api.current.nudge(-1);
    };

    api.current.nudge = (dir) => {
      st.v = dir * 1100; // glides roughly one card width
    };

    vp.addEventListener("pointerdown", onDown);
    vp.addEventListener("pointermove", onMove);
    vp.addEventListener("pointerup", onUp);
    vp.addEventListener("pointercancel", onUp);
    vp.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      vp.removeEventListener("pointerdown", onDown);
      vp.removeEventListener("pointermove", onMove);
      vp.removeEventListener("pointerup", onUp);
      vp.removeEventListener("pointercancel", onUp);
      vp.removeEventListener("keydown", onKey);
    };
  }, [speed]);

  const arrow = "M5 12h14M13 6l6 6-6 6";
  return (
    <div>
      <div className="wrap mb-4 flex justify-end gap-3">
        <button type="button" aria-label="Previous reviews" onClick={() => api.current.nudge(1)} className="marquee-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: "scaleX(-1)" }}>
            <path d={arrow} />
          </svg>
        </button>
        <button type="button" aria-label="Next reviews" onClick={() => api.current.nudge(-1)} className="marquee-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={arrow} />
          </svg>
        </button>
      </div>

      <div ref={viewport} className="marquee" role="region" aria-label={label} tabIndex={0}>
        <div ref={track} className="marquee-track">
          <ul ref={group} className="marquee-group">{children}</ul>
          <ul className="marquee-group" aria-hidden="true">{children}</ul>
        </div>
      </div>
    </div>
  );
}
