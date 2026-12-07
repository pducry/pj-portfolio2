"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

const STAGGER = 60;
const BATCH_WINDOW = 360;

type TextNode = Text & { _full?: string };
type Line = HTMLElement & {
  _nodes?: TextNode[];
  _total?: number;
  _p?: number;
  _phase?: "wait" | "typing" | "done";
  _type?: ((now: number) => boolean) | null;
  _caret?: HTMLSpanElement | null;
};

/**
 * One-time list reveal. A row types itself in, left to right, the first time
 * it enters, and the letters stay. Nothing shortens a row after it has started.
 * Rows opt in with data-list-line.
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

    const paint = (line: Line, active: boolean) => {
      const text = [line, ...Array.from(line.querySelectorAll<HTMLElement>("span, p"))].filter(
        (el) => !el.classList.contains("list-caret")
      );
      if (active) {
        text.forEach((el) => {
          if (el.dataset.listColor == null) el.dataset.listColor = el.style.color;
          el.style.color = "var(--foreground)";
        });
        return;
      }
      text.forEach((el) => {
        if (el.dataset.listColor == null) return;
        el.style.color = el.dataset.listColor;
        delete el.dataset.listColor;
      });
    };

    // The full string stays in the layout, so a row's baseline and height never
    // change while it types. Only the paint is clipped. The caret is positioned
    // on the list root, outside the clipped text, so it cannot stretch a cell.
    // Clip an inner box. Clipping the line itself empties its intersection
    // rectangle, so the row never counts as on screen and never starts.
    const clipHost = (node: TextNode): HTMLElement | null => {
      const parent = node.parentElement;
      if (!parent) return null;
      if (!parent.hasAttribute("data-list-line")) return parent;
      const host = document.createElement("span");
      host.className = "list-clip";
      parent.insertBefore(host, node);
      host.appendChild(node);
      return host;
    };

    const clipNode = (node: TextNode, count: number) => {
      const host = clipHost(node);
      if (!host) return;
      const full = node._full || "";
      if (node.data !== full) node.data = full;
      if (count >= full.length) {
        if (host.style.clipPath) host.style.clipPath = "";
        return;
      }
      if (count <= 0 || !full) {
        host.style.clipPath = "inset(0 100% 0 0)";
        return;
      }
      if (host.style.clipPath) host.style.clipPath = "";
      const range = document.createRange();
      range.setStart(node, 0);
      range.setEnd(node, count);
      const revealedRight = range.getBoundingClientRect().right;
      const inset = Math.max(0, host.getBoundingClientRect().right - revealedRight);
      host.style.clipPath = `inset(0 ${inset}px 0 0)`;
    };

    const placeCaret = (line: Line, node: TextNode, count: number) => {
      const full = node._full || "";
      if (count <= 0 || count > full.length) return;
      const range = document.createRange();
      range.setStart(node, count - 1);
      range.setEnd(node, count);
      const rect = range.getBoundingClientRect();
      const base = root.getBoundingClientRect();
      let mark = line._caret;
      if (!mark) {
        mark = document.createElement("span");
        mark.className = "list-caret";
        mark.setAttribute("aria-hidden", "true");
        mark.style.cssText =
          "position:absolute;width:.72em;pointer-events:none;background:var(--foreground);box-shadow:0 0 0 2px var(--background);z-index:2";
        line._caret = mark;
        root.appendChild(mark);
      }
      mark.style.left = `${rect.right - base.left + 4}px`;
      mark.style.top = `${rect.top - base.top}px`;
      mark.style.height = `${rect.height}px`;
    };

    const show = (line: Line, p: number, caret: boolean) => {
      if (line._phase === "done") p = 1;
      else if (line._p != null && p < line._p) p = line._p;
      if (p >= 1) caret = false;
      else if (p <= 0) caret = false;

      capture(line);
      const nodes = line._nodes || [];
      const total = line._total || 0;
      line._p = p;
      let keep = Math.round(total * p);
      let last: TextNode | null = null;
      let lastCount = 0;
      for (const node of nodes) {
        const full = node._full || "";
        const count = Math.min(full.length, Math.max(0, keep));
        keep -= count;
        clipNode(node, count);
        if (count > 0) {
          last = node;
          lastCount = count;
        }
      }
      if (p >= 1) clearClip(line);
      if (caret && last && p < 1) placeCaret(line, last, lastCount);
      else if (line._caret) {
        line._caret.remove();
        line._caret = null;
      }
      paint(line, Boolean(caret && last && p < 1));
    };

    const clearClip = (line: Line) => {
      if (line.style.clipPath) line.style.clipPath = "";
      line.querySelectorAll<HTMLElement>("*").forEach((el) => {
        if (el.style.clipPath) el.style.clipPath = "";
      });
    };

    const restore = (line: Line) => {
      line._caret?.remove();
      line._caret = null;
      paint(line, false);
      line.style.minHeight = "";
      clearClip(line);
      line.querySelectorAll("span.list-clip").forEach((host) => {
        const parent = host.parentElement;
        if (!parent) return;
        while (host.firstChild) parent.insertBefore(host.firstChild, host);
        host.remove();
      });
      (line._nodes || []).forEach((node) => {
        if (node.isConnected && node._full != null) node.data = node._full;
      });
    };

    if (reduced) return;

    if (getComputedStyle(root).position === "static") root.style.position = "relative";

    lines().forEach((line) => {
      capture(line);
      const link = line.querySelector("a");
      const named = link || line;
      if (!named.getAttribute("aria-label")) {
        const label = (named.textContent || "").replace(/\s+/g, " ").trim();
        if (label) named.setAttribute("aria-label", label);
      }
      line._phase = "wait";
      line._p = undefined;
      show(line, 0, false);
    });

    let raf = 0;
    let running = false;

    const frame = (now: number) => {
      let typing = false;
      lines().forEach((line) => {
        if (!line._type) return;
        if (line._type(now)) line._type = null;
        else typing = true;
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
      if (line._phase === "done") return;
      capture(line);
      line._phase = "typing";
      const duration = Math.max(700, Math.min(1200, (line._total || 0) * 22));
      let started = 0;
      line._type = (now) => {
        if (line._phase === "done") return true;
        if (!started) started = now + delay;
        if (now < started) return false;
        const p = Math.min(1, (now - started) / duration);
        show(line, p, p > 0 && p < 1);
        if (p < 1) return false;
        line._phase = "done";
        show(line, 1, false);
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
            startType(line, Math.min(batch, 8) * STAGGER);
            batch += 1;
          });
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0.01 }
    );

    lines().forEach((line) => observer.observe(line));
    const onResize = () => {
      lines().forEach((line) => {
        clearClip(line);
        line._nodes = undefined;
        capture(line);
        if (line._phase === "done") show(line, 1, false);
        else if (line._phase === "wait") show(line, 0, false);
        else if (line._p != null) show(line, line._p, line._phase === "typing" && line._p > 0 && line._p < 1);
      });
    };
    window.addEventListener("resize", onResize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
      lines().forEach(restore);
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}
