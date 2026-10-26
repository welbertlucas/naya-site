"use client";

import { useEffect, useRef, useState } from "react";
import { MAP } from "@/content";

// O mapa da Naya: a marca no centro, seis menus grandes em volta (cada um leva à sua seção) e os submenus pequenos ligados por linhas finas.
// Como no mapa do claude.com, cada nó flutua devagar no próprio ritmo e as linhas acompanham. Em tela estreita vira uma lista simples, parada.
// As linhas se desenham quando o mapa entra na tela; passar o mouse (ou o foco) num menu acende as suas linhas. Com "reduzir movimento", nada flutua.
type Node = { id: string; x: number; y: number; amp: number };
const CENTER: Node = { id: "c", x: 50, y: 50, amp: 0.35 };
const NODES: Node[] = [CENTER, ...MAP.flatMap((g) => [{ id: g.id, x: g.x, y: g.y, amp: 0.9 }, ...g.items.map((it, i) => ({ id: `${g.id}-${i}`, x: it.x, y: it.y, amp: 1.2 }))])];
const BASE = Object.fromEntries(NODES.map((n) => [n.id, n]));

const pos = (id: string) => ({ "--x": `${BASE[id].x}%`, "--y": `${BASE[id].y}%` }) as React.CSSProperties;

export function NayaMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setLive(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setLive(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);

    // Cada nó tem frequências e fases próprias (sem acaso: o mesmo desenho em toda visita). O ponteiro empurra o mapa de leve para o lado oposto.
    const seed = (s: string, k: number) => { let h = k * 31; for (const c of s) h = (h * 33 + c.charCodeAt(0)) % 10007; return h / 10007; };
    const motion = NODES.map((n) => ({ n, fx: 0.25 + seed(n.id, 1) * 0.35, fy: 0.2 + seed(n.id, 2) * 0.35, px: seed(n.id, 3) * 6.28, py: seed(n.id, 4) * 6.28 }));
    const els = Object.fromEntries(NODES.map((n) => [n.id, el.querySelectorAll<HTMLElement>(`[data-n="${n.id}"]`)]));
    const lines = Array.from(el.querySelectorAll<SVGLineElement>("line[data-a]"));
    const wide = window.matchMedia("(min-width: 768px)");
    let raf = 0, onScreen = false, mx = 0, my = 0, cx = 0, cy = 0;
    const onMove = (e: PointerEvent) => { const r = el.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - 0.5; my = (e.clientY - r.top) / r.height - 0.5; };
    const frame = (now: number) => {
      raf = 0;
      if (!onScreen || !wide.matches) return;
      const t = now / 1000;
      cx += (mx - cx) * 0.04; cy += (my - cy) * 0.04;
      const at: Record<string, [number, number]> = {};
      for (const { n, fx, fy, px, py } of motion) {
        const x = n.x + Math.sin(t * fx + px) * n.amp - cx * n.amp * 1.5;
        const y = n.y + Math.cos(t * fy + py) * n.amp * 1.4 - cy * n.amp * 1.5;
        at[n.id] = [x, y];
        els[n.id].forEach((e) => { e.style.setProperty("--x", `${x}%`); e.style.setProperty("--y", `${y}%`); });
      }
      for (const l of lines) {
        const a = at[l.dataset.a!], b = at[l.dataset.b!];
        l.setAttribute("x1", String(a[0])); l.setAttribute("y1", String(a[1])); l.setAttribute("x2", String(b[0])); l.setAttribute("y2", String(b[1]));
      }
      raf = requestAnimationFrame(frame);
    };
    const vis = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen && !raf) raf = requestAnimationFrame(frame); });
    vis.observe(el);
    window.addEventListener("pointermove", onMove);
    return () => { io.disconnect(); vis.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("pointermove", onMove); };
  }, []);

  const line = (a: string, b: string, sub: boolean) => (
    <line key={`${a}-${b}`} data-a={a} data-b={b} pathLength={1} className={`map-line${sub ? " map-line-sub" : ""}`} x1={BASE[a].x} y1={BASE[a].y} x2={BASE[b].x} y2={BASE[b].y} />
  );

  return (
    <div ref={ref} data-live={live || undefined} className="naya-map relative mx-auto w-full max-w-5xl md:aspect-[16/11]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        data-n="c"
        src="/naya-logo-3d.webp"
        alt="Naya.ia"
        width={1000}
        height={347}
        style={pos("c")}
        className="relative z-10 mx-auto w-64 md:absolute md:left-[var(--x)] md:top-[var(--y)] md:w-[30%] md:-translate-x-1/2 md:-translate-y-1/2"
      />

      <ol className="mt-10 flex flex-col gap-8 text-center md:mt-0 md:block">
        {MAP.map((g, gi) => (
          <li key={g.id} className="map-group group" style={{ "--d": `${gi * 0.18}s` } as React.CSSProperties}>
            <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden h-full w-full md:block">
              {line("c", g.id, false)}
              {g.items.map((_, i) => line(g.id, `${g.id}-${i}`, true))}
            </svg>
            <a
              data-n={g.id}
              href={g.href}
              style={pos(g.id)}
              className="display z-10 block text-2xl font-bold leading-tight underline-offset-4 hover:underline md:absolute md:left-[var(--x)] md:top-[var(--y)] md:w-max md:max-w-[30%] md:-translate-x-1/2 md:-translate-y-1/2 md:text-center md:text-[clamp(1.05rem,1.9vw,1.6rem)]"
            >
              {g.title}
            </a>
            <ul className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[0.95rem] text-muted md:mt-0 md:block">
              {g.items.map((it, i) => (
                <li
                  key={it.t}
                  data-n={`${g.id}-${i}`}
                  style={pos(`${g.id}-${i}`)}
                  className="map-sub md:absolute md:left-[var(--x)] md:top-[var(--y)] md:w-max md:max-w-[22%] md:-translate-x-1/2 md:-translate-y-1/2 md:text-center md:text-ink/80 md:text-[clamp(0.75rem,1.05vw,0.95rem)] md:leading-tight"
                >
                  {it.t}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
