"use client";

import { useEffect, useRef, useState } from "react";
import { type Moment, MOMENTS } from "@/content";
import { Sky } from "@/components/sky";
import { setSkyMinute, skyAt } from "@/lib/sky";

// O relógio do dia: fica fixo ao lado do texto, mostra a hora do momento que está no meio da tela e muda o "tempo" (cores e posição do sol) do site todo.
// Decorativo para leitores de tela: cada seção traz a hora no próprio título, e a lista de momentos é uma navegação comum por links.
const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const fmt = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(Math.round(m) % 60).padStart(2, "0")}`;

export function DayClock({ moments = MOMENTS }: { moments?: Moment[] }) {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(toMin(moments[0].time));
  const frame = useRef<number | null>(null);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = moments.map((m) => document.getElementById(m.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { const i = moments.findIndex((m) => m.id === e.target.id); if (i >= 0) setActive(i); }
    }, { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [moments]);

  useEffect(() => {
    document.body.dataset.tempo = moments[active].tempo;
    const to = toMin(moments[active].time);
    if (reduce.current) { setShown(to); return; }
    const from = shown, start = performance.now(), dur = 700;
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / dur), eased = 1 - Math.pow(1 - k, 3);
      setShown(from + (to - from) * eased);
      if (k < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
    return () => { if (frame.current) cancelAnimationFrame(frame.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, moments]);

  // O céu acompanha a hora mostrada, quadro a quadro: a luz e as cores passam de uma hora para a outra.
  useEffect(() => {
    const root = document.documentElement.style;
    for (const [k, v] of Object.entries(skyAt(shown))) root.setProperty(k, v);
    setSkyMinute(shown);
  }, [shown]);

  return (
    <>
      <Sky />
      <aside className="fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-4 border-b border-line bg-ground/85 px-5 py-2.5 backdrop-blur lg:inset-y-0 lg:right-auto lg:w-72 lg:flex-col lg:items-start lg:justify-between lg:border-b-0 lg:border-r lg:bg-transparent lg:px-8 lg:py-9 lg:backdrop-blur-none">
        <a href="#madrugada" className="flex items-center gap-2" aria-label="Naya.ia, ir ao início">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/naya-mark.png" alt="" width={28} height={28} className="h-7 w-auto" />
          <span className="display text-lg font-bold">Naya.ia</span>
        </a>
        <div aria-hidden className="flex flex-col lg:gap-1">
          <span className="display tabular text-3xl font-bold leading-none lg:text-7xl">{fmt(shown)}</span>
          <span className="hidden text-sm text-muted lg:block">{moments[active].label}</span>
        </div>
        <nav aria-label="Momentos do dia" className="hidden lg:block">
          <ol className="flex flex-col gap-1.5">
            {moments.map((m, i) => (
              <li key={m.id}>
                <a href={`#${m.id}`} aria-current={i === active ? "true" : undefined} className={`display flex items-baseline gap-3 text-sm transition-colors ${i === active ? "text-ink" : "text-muted hover:text-ink"}`}>
                  <span className="tabular w-11 font-semibold">{m.time}</span>
                  <span>{m.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <a href="https://app.naya.ia.br/login" className="display rounded-lg border border-line px-4 py-2 text-sm font-semibold hover:border-accent lg:w-full lg:text-center">Entrar</a>
      </aside>
    </>
  );
}
