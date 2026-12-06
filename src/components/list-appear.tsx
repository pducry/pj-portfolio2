"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

const ZONE = 88;
const STAGGER = 120;
const BATCH_WINDOW = 360;

type TextNode = Text & { _full?: string };
type Line = HTMLElement & {
  _nodes?: TextNode[];
  _total?: number;
  _p?: number;
  _phase?: "wait" | "typing" | "live";
  _del?: boolean;
  _type?: ((now: number) => boolean) | null;
  _caret?: HTMLSpanElement | null;
};

/**
 * List text appearance, as on Studio Blunt's lists, played large enough to read.
 * A row lights up and types itself in, left to right, the first time it enters.
 * Scrolling up into the header deletes it from the right, and scrolling back
 * types it in again. Rows opt in with data-list-line.
 */
export function ListAppear({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lines = () => Array.from(root.querySelectorAll<Line>("[data-list-line]"));

    const visibleText = (line: Line) => {
      const found: TextNode[] = [];
      const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
      let node = walker.nextNode() as TextNode | null;
      while (node) {
        const parent = node.parentElement;
        if (parent && !parent.classList.contains("list-caret")) {
          let shown = true;
          let ancestor: Element | null = parent;
          while (ancestor && ancestor !== line) {
            const style = getComputedStyle(ancestor);
            if (style.display === "none" || style.visibility === "hidden") {
              shown = false;
              break;
            }
            ancestor = ancestor.parentElement;
          }
          if (shown && (node._full != null || node.data.trim())) {
            if (node._full == null) node._full = node.data;
            found.push(node);
          }
        }
        node = walker.nextNode() as TextNode | null;
      }
      return found;
    };

    const capture = (line: Line) => {
      if (line._nodes?.length && line._nodes.every((node) => node.isConnected)) return;
      line._nodes = visibleText(line);
      line._total = line._nodes.reduce((sum, node) => sum + (node._full?.length || 0), 0);
    };

    const show = (line: Line, p: number, caret: boolean) => {
      capture(line);
      const nodes = line._nodes || [];
      const total = line._total || 0;
      line._p = p;
      let keep = Math.round(total * p);
      let last: TextNode | null = null;
      for (const node of nodes) {
        const full = node._full || "";
        const count = Math.min(full.length, Math.max(0, keep));
        keep -= count;
        const next = full.slice(0, count);
        if (node.data !== next) node.data = next;
        if (count > 0) last = node;
      }
      let mark = line._caret;
      const anchor = last || nodes[0];
      if (caret && anchor) {
        if (!mark) {
          mark = document.createElement("span");
          mark.className = "list-caret";
          mark.setAttribute("aria-hidden", "true");
          mark.style.cssText =
            "display:inline-block;width:.72em;height:1.25em;margin-left:4px;vertical-align:-.24em;background:var(--foreground);box-shadow:0 0 0 2px var(--background)";
          line._caret = mark;
        }
        if (last) {
          if (mark.previousSibling !== last) last.after(mark);
        } else if (mark.nextSibling !== anchor) {
          anchor.before(mark);
        }
      } else if (mark) {
        mark.remove();
        line._caret = null;
      }
      paint(line, Boolean(caret && anchor));
    };

    const paint = (line: Line, active: boolean) => {
      const text = [line, ...Array.from(line.querySelectorAll<HTMLElement>("span, p"))].filter(
        (el) => !el.classList.contains("list-caret")
      );
      if (active) {
        line.style.backgroundColor = "color-mix(in srgb, var(--foreground) 16%, transparent)";
        line.style.boxShadow = "inset 4px 0 0 var(--foreground)";
        text.forEach((el) => {
          if (el.dataset.listColor == null) el.dataset.listColor = el.style.color;
          el.style.color = "var(--foreground)";
        });
        return;
      }
      line.style.backgroundColor = "";
      line.style.boxShadow = "";
      text.forEach((el) => {
        if (el.dataset.listColor == null) return;
        el.style.color = el.dataset.listColor;
        delete el.dataset.listColor;
      });
    };

    const restore = (line: Line) => {
      line._caret?.remove();
      line._caret = null;
      paint(line, false);
      line.style.transition = "";
      line.style.minHeight = "";
      (line._nodes || []).forEach((node) => {
        if (node.isConnected && node._full != null) node.data = node._full;
      });
    };

    if (reduced) return;

    const lockHeight = (line: Line) => {
      const height = line.getBoundingClientRect().height;
      if (height) line.style.minHeight = `${height}px`;
    };

    lines().forEach((line) => {
      capture(line);
      const link = line.querySelector("a");
      const named = link || line;
      if (!named.getAttribute("aria-label")) {
        const label = (named.textContent || "").replace(/\s+/g, " ").trim();
        if (label) named.setAttribute("aria-label", label);
      }
      lockHeight(line);
      line.style.transition = "background-color .35s ease, box-shadow .35s ease";
      line._phase = "wait";
      line._del = false;
      show(line, 0, false);
    });

    let raf = 0;
    let running = false;

    const edge = () => {
      const header = document.querySelector("header");
      return header ? header.getBoundingClientRect().bottom : 0;
    };

    const applyScroll = (line: Line) => {
      const y = line.getBoundingClientRect().top;
      const from = edge();
      if (y > from + ZONE + 4 && !line._del) {
        if (line._p !== 1) show(line, 1, false);
        return;
      }
      const deleted = Math.max(0, Math.min(1, (from + ZONE - y) / ZONE));
      show(line, 1 - deleted, deleted > 0 && deleted < 1);
      line._del = deleted > 0;
    };

    const frame = (now: number) => {
      let typing = false;
      lines().forEach((line) => {
        if (line._type) {
          if (line._type(now)) line._type = null;
          else typing = true;
        } else if (line._phase === "live") {
          applyScroll(line);
        }
      });
      if (typing) raf = requestAnimationFrame(frame);
      else running = false;
    };

    const kick = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };

    const startType = (line: Line, delay: number) => {
      capture(line);
      line._phase = "typing";
      const duration = Math.max(700, Math.min(1200, (line._total || 0) * 22));
      let started = 0;
      line._type = (now) => {
        if (!started) started = now + delay;
        if (now < started) {
          show(line, 0, true);
          return false;
        }
        const p = Math.min(1, (now - started) / duration);
        show(line, p, p < 1);
        if (p < 1) return false;
        line._phase = "live";
        applyScroll(line);
        return true;
      };
      kick();
    };

    let batch = 0;
    let batchAt = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
          .forEach((entry) => {
            const line = entry.target as Line;
            observer.unobserve(line);
            if (line._phase !== "wait") return;
            const now = performance.now();
            if (now - batchAt > BATCH_WINDOW) batch = 0;
            batchAt = now;
            startType(line, Math.min(batch, 12) * STAGGER);
            batch += 1;
          });
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0.01 }
    );

    lines().forEach((line) => observer.observe(line));
    window.addEventListener("scroll", kick, { passive: true });
    const onResize = () => {
      lines().forEach((line) => {
        line._nodes = undefined;
        capture(line);
        if (line._phase === "wait") show(line, 0, false);
        else if (line._phase === "live") {
          if (line._p === 1) {
            line.style.minHeight = "";
            lockHeight(line);
          }
          applyScroll(line);
        }
        else if (line._p != null) show(line, line._p, line._phase === "typing" && line._p < 1);
      });
    };
    window.addEventListener("resize", onResize);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
      lines().forEach(restore);
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}
