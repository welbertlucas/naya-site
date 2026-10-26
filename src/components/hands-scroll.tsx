"use client";

import { useEffect, useRef } from "react";

// A mão humana e a mão azul da Naya, de ponta a ponta da tela. A rolagem aproxima as duas (descendo) ou afasta (subindo); quando os dedos se tocam,
// saem ondas de luz do ponto de contato. As mãos ficam presas no meio da tela enquanto a rolagem passa por este trecho.
// Com "reduzir movimento": as mãos já aparecem juntas, paradas.
const CUT = 790 / 1600; // onde a imagem original foi cortada entre as duas mãos
const APART = 42; // % da largura de cada mão que ela anda para fora quando estão afastadas
const MEET = 2.6; // % da largura de cada mão que ela anda para dentro para os dedos se encostarem

export function HandsScroll() {
  const track = useRef<HTMLDivElement>(null);
  const left = useRef<HTMLImageElement>(null);
  const right = useRef<HTMLImageElement>(null);
  const fx = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current, l = left.current, r = right.current, f = fx.current;
    if (!el || !l || !r || !f) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, joined = false;
    const paint = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const run = Math.max(1, rect.height - window.innerHeight);
      const p = reduce ? 1 : Math.min(1, Math.max(0, -rect.top / (run * 0.7)));
      const e = 1 - Math.pow(1 - p, 3);
      const off = (1 - e) * APART - e * MEET;
      l.style.transform = `translateX(${-off}%)`;
      r.style.transform = `translateX(${off}%)`;
      const now = p > 0.985;
      if (now && !joined && !reduce) { f.classList.remove("on"); void f.offsetWidth; f.classList.add("on"); }
      joined = now;
      f.style.opacity = now ? "1" : "0";
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  return (
    <div ref={track} className="relative -mx-6 h-[150vh] sm:-mx-12 lg:-mx-16 xl:-mx-24">
      <div
        role="img"
        aria-label="Uma mão humana e a mão robótica azul da Naya se aproximando até os dedos se tocarem."
        className="sticky top-[calc(50vh-13.6vw)] flex w-full overflow-x-clip lg:top-[calc(50vh-10vw)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={left} src="/img/mao-humana.webp" alt="" width={790} height={434} style={{ width: `${CUT * 100}%` }} className="h-auto will-change-transform" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={right} src="/img/mao-naya.webp" alt="" width={810} height={434} style={{ width: `${(1 - CUT) * 100}%` }} className="h-auto will-change-transform" />
        <div ref={fx} aria-hidden className="touch-fx" style={{ left: `${CUT * 100}%`, top: "33%", opacity: 0 }} />
      </div>
    </div>
  );
}
