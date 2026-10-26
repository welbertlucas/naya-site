"use client";

import { useEffect, useRef } from "react";

// O Cérebro da Naya em vídeo, girando devagar sobre uma linha de luz. O fundo do vídeo é quase preto: com "screen" ele some sobre o céu da noite,
// e a máscara radial apaga as bordas do quadro. Decorativo. Com "reduzir movimento": só o quadro parado.
export function BrainVideo({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.pause();
  }, []);
  return (
    <div aria-hidden className={`brain-video ${className}`}>
      <video ref={ref} className="h-full w-full object-cover" poster="/img/cerebro-poster.jpg" autoPlay muted loop playsInline preload="auto">
        <source src="/img/cerebro.webm" type="video/webm" />
        <source src="/img/cerebro.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
