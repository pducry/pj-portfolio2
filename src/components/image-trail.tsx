"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

/**
 * Lateral overlapping picture trail, as on Studio Blunt's first screen:
 * a 9:16 card follows the pointer, and every ~90px of travel leaves a
 * clone behind that closes to a centre line. Caps at six trail cards.
 */
const IMAGES = [
  "/projects/mude/mude-01.webp",
  "/projects/mude/mude-03.webp",
  "/projects/mude/mude-05.webp",
  "/projects/artas/artas_01.png",
  "/projects/caju/Caju1.png",
  "/projects/caju/Caju4.png",
  "/projects/combustion/combustion1.png",
  "/projects/combustion/combustion3.png",
  "/projects/descomplica/descomplica-1.jpg",
  "/projects/descomplica/descomplica-2.jpg",
  "/projects/estapar/estapar-zul-landing.webp",
  "/projects/estapar/estapar-app-section.webp",
  "/projects/mpcraft/mpcraft_hero.png",
  "/projects/art-direction/ad_01.png",
  "/projects/art-direction/ad_07.png",
  "/projects/art-direction/ad_11.jpg",
  "/gallery/pj_005.png",
  "/gallery/pj_028.png",
  "/gallery/pj_045.png",
  "/gallery/FFForma41.png",
].map(asset);

function shuffle<T>(items: T[]): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

type Props = {
  /** Keep the trail only while this element still sits on screen (first-screen feel). */
  activeWhile?: string;
};

export function ImageTrail({ activeWhile = "#projects" }: Props) {
  const leadRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lead = leadRef.current;
    const img = imgRef.current;
    const layer = layerRef.current;
    if (!lead || !img || !layer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const list = shuffle(IMAGES);
    list.forEach((src) => {
      const preload = new Image();
      preload.src = src;
    });

    let index = 0;
    let run = 0;
    let lastX = 0;
    let lastY = 0;
    let active = false;
    let visible = false;
    let raf = 0;
    const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
    const pos = { x: mouse.x, y: mouse.y };
    const trails: HTMLDivElement[] = [];

    const gateOpen = () => {
      const marker = document.querySelector(activeWhile);
      if (!marker) return true;
      return marker.getBoundingClientRect().top > innerHeight * 0.28;
    };

    const show = () => {
      if (visible) return;
      visible = true;
      img.src = list[index];
      lead.classList.add("on");
      pos.x = mouse.x + 18;
      pos.y = mouse.y + 22;
      // Start from the pointer so the first card does not slide in from elsewhere.
      lead.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
    };

    const hide = () => {
      visible = false;
      active = false;
      lead.classList.remove("on");
      clearTrails();
    };

    const dropTrail = () => {
      if (!visible) return;
      const clone = document.createElement("div");
      clone.className = "image-trail-card trail on";
      clone.setAttribute("aria-hidden", "true");
      clone.style.transform = lead.style.transform;
      clone.innerHTML = `<img alt="" src="${img.getAttribute("src") ?? ""}">`;
      layer.insertBefore(clone, lead);
      trails.push(clone);
      while (trails.length > 6) trails.shift()?.remove();
      const anim = clone.animate(
        [
          { clipPath: "inset(0 0 0 0)" },
          { clipPath: "inset(0 0 0 0)", offset: 0.35 },
          { clipPath: "inset(50% 0 50% 0)" },
        ],
        {
          duration: 1300,
          easing: "cubic-bezier(.77, 0, .18, 1)",
          fill: "forwards",
        },
      );
      anim.onfinish = () => {
        clone.remove();
        const i = trails.indexOf(clone);
        if (i >= 0) trails.splice(i, 1);
      };
    };

    const clearTrails = () => {
      trails.forEach((el) => el.remove());
      trails.length = 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      // Step aside over the site header so nav links keep a clear hit area (Studio Blunt).
      const overChrome = !!(e.target instanceof Element && e.target.closest("header"));
      if (overChrome || !gateOpen()) {
        if (visible) hide();
        return;
      }

      if (!active) {
        active = true;
        lastX = e.clientX;
        lastY = e.clientY;
        run = 0;
        show();
        return;
      }

      if (!visible) show();

      run += Math.hypot(e.clientX - lastX, e.clientY - lastY);
      lastX = e.clientX;
      lastY = e.clientY;
      if (run > 90) {
        run = 0;
        dropTrail();
        index = (index + 1) % list.length;
        img.src = list[index];
      }
    };

    const tick = () => {
      if (visible) {
        const ox = 18;
        const oy = 22;
        pos.x += (mouse.x + ox - pos.x) * 0.18;
        pos.y += (mouse.y + oy - pos.y) * 0.18;
        lead.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
      }
      if (!gateOpen() && visible) hide();
      raf = requestAnimationFrame(tick);
    };

    const onLeave = () => hide();
    const onScroll = () => {
      if (!gateOpen() && visible) hide();
    };

    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      clearTrails();
    };
  }, [activeWhile]);

  return (
    <div ref={layerRef} className="image-trail-layer" aria-hidden="true">
      <div ref={leadRef} className="image-trail-card">
        <img ref={imgRef} alt="" />
      </div>
    </div>
  );
}
