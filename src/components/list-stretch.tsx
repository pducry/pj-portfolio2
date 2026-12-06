"use client";

import { useEffect, useRef, type ReactNode } from "react";

const SPREAD = 960;

type Row = HTMLElement & { _y?: number; _oy?: number };

/**
 * Scroll stretch for list rows, in the same spirit as Studio Blunt's lists:
 * while the page moves down quickly, rows arriving at the bottom come in
 * spread apart and close up as they rise. Rows opt in with data-stretch-row.
 */
export function ListStretch({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rows = () => Array.from(root.querySelectorAll<Row>("[data-stretch-row]"));
    const touchQuery = window.matchMedia("(hover: none) and (pointer: coarse)");

    let lastTop = window.scrollY;
    let speed = 0;
    let amount = 0;
    let stretched = false;
    let running = false;
    let lastTime = 0;
    let raf = 0;

    const measure = () => {
      const st = window.scrollY;
      rows().forEach((row) => {
        row._y = row.getBoundingClientRect().top + st - (row._oy || 0);
      });
    };

    const clearMotion = () => {
      rows().forEach((row) => {
        row._oy = 0;
        row.style.transform = "";
        row.style.willChange = "";
      });
    };

    const frame = (now: number) => {
      const dt = Math.max(8, Math.min(50, lastTime ? now - lastTime : 16));
      lastTime = now;
      const touch = touchQuery.matches;
      const st = window.scrollY;
      const moved = Math.max(0, st - lastTop);
      lastTop = st;

      speed += (moved / dt - speed) * Math.min(1, dt / (touch ? 180 : 100));
      const want = Math.pow(Math.max(0, Math.min(1, (speed - 0.4) / 1.4)), 1.8);
      amount +=
        (want - amount) *
        Math.min(1, dt / (want > amount ? (touch ? 200 : 120) : touch ? 450 : 300));
      if (amount < 0.002) amount = 0;

      if (!amount && !stretched) {
        running = false;
        clearMotion();
        return;
      }

      const ending = stretched && !amount;
      stretched = amount > 0;
      const height = window.innerHeight;
      const edge = 100;
      const span = Math.max(1, height - edge);

      rows().forEach((row) => {
        if (row._y == null) return;
        const y = row._y - st;
        let target = 0;
        if (amount && y > edge - 80 && y < height + 120) {
          const t = Math.max(0, Math.min(1, (y - edge) / span));
          target = amount * SPREAD * t * t;
        }
        const next = touch ? Math.round(target * 4) / 4 : Math.round(target * 2) / 2;
        if (next === (row._oy || 0)) return;
        row._oy = next;
        row.style.transform = next
          ? touch
            ? `translate3d(0,${next}px,0)`
            : `translateY(${next}px)`
          : "";
        if (next) row.style.willChange = "transform";
      });

      if (ending) clearMotion();
      raf = requestAnimationFrame(frame);
    };

    const onScroll = () => {
      if (running) return;
      measure();
      running = true;
      lastTime = 0;
      raf = requestAnimationFrame(frame);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(raf);
      clearMotion();
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}
