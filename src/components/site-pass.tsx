"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

/**
 * A viewport module. The page image stays framed and travels upward as the
 * section is scrolled, so the whole site passes through once.
 */
export function SitePass({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const moverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    const mover = moverRef.current;
    if (!section || !frame || !mover) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const update = () => {
      const header = document.querySelector("header");
      const top = header ? Math.round(header.getBoundingClientRect().height) : 0;
      const frameH = Math.max(0, window.innerHeight - top);
      frame.style.top = `${top}px`;
      frame.style.height = `${frameH}px`;

      if (reduced) {
        section.style.height = `${frameH}px`;
        mover.style.transform = "translate3d(0,0,0)";
        return;
      }
      section.style.height = "";
      const distance = Math.max(1, section.offsetHeight - frameH);
      const passed = Math.min(Math.max(-section.getBoundingClientRect().top, 0), distance);
      const travel = Math.max(0, mover.offsetHeight - frameH);
      mover.style.transform = `translate3d(0, ${(-passed / distance) * travel}px, 0)`;
    };

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    const img = mover.querySelector("img");
    img?.addEventListener("load", update);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      img?.removeEventListener("load", update);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[280vh] border-b border-border" aria-label={alt}>
      <div ref={frameRef} className="sticky top-0 h-dvh overflow-hidden bg-background">
        <div ref={moverRef} className="w-full will-change-transform">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="block w-full h-auto"
            sizes="100vw"
          />
        </div>
      </div>
    </section>
  );
}
