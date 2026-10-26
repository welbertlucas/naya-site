"use client";

import { useEffect, useState } from "react";
import type { Line } from "@/components/transcript";

// A conversa do topo se escreve uma vez, ao abrir a página: o cliente pergunta, a Naya "digita" e responde. Com movimento reduzido, aparece pronta.
export function LiveTranscript({ lines }: { lines: Line[] }) {
  const [count, setCount] = useState(lines.length);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setCount(0);
    const timers: ReturnType<typeof setTimeout>[] = [];
    let t = 700;
    lines.forEach((l, i) => {
      if (l.who === "naya") { timers.push(setTimeout(() => setTyping(true), t)); t += 1300; }
      timers.push(setTimeout(() => { setTyping(false); setCount(i + 1); }, t));
      t += 900;
    });
    return () => timers.forEach(clearTimeout);
  }, [lines]);

  return (
    <figure className="max-w-xl" aria-label="Conversa de exemplo">
      <ol className="flex min-h-[9.5rem] flex-col gap-3.5 border-l-2 border-line pl-5">
        {lines.slice(0, count).map((l, i) => (
          <li key={i} className="grid grid-cols-[3.25rem_1fr] gap-3">
            <time className="display tabular pt-1 text-xs text-muted">{l.at}</time>
            <p className={`display text-[1.0625rem] leading-snug ${l.who === "cliente" ? "font-medium text-muted" : "font-semibold text-ink"}`}>
              <span className="sr-only">{l.who === "cliente" ? "Cliente: " : "Naya: "}</span>
              {l.who === "naya" && <span aria-hidden className="mr-2 inline-block size-2 rounded-full bg-accent align-middle" />}
              {l.text}
            </p>
          </li>
        ))}
        {typing && <li aria-hidden className="grid grid-cols-[3.25rem_1fr] gap-3"><span /><p className="display text-sm text-muted">Naya está digitando…</p></li>}
      </ol>
      <figcaption className="mt-3 pl-5 text-sm text-muted">Conversa de exemplo, escrita para este site.</figcaption>
    </figure>
  );
}
