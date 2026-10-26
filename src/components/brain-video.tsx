"use client";

import { useEffect, useRef } from "react";

// O Cérebro da Naya em vídeo, girando devagar sobre uma linha de luz. O fundo do vídeo é quase preto: com "screen" ele some sobre o céu da noite,
// e a máscara radial apaga as bordas do quadro. Decorativo. Com "reduzir movimento": só o quadro parado.
// No iPhone: o MP4 (H.264) vem primeiro, porque o Safari do iOS pode escolher o WebM e não tocar; e, se o autoplay for barrado (modo de pouca energia),
// o vídeo começa no primeiro toque ou rolagem da página.
export function BrainVideo({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.pause(); return; }
    v.muted = true;
    const tryPlay = () => { v.play().then(stopWaiting, () => {}); };
    const events = ["touchstart", "pointerdown", "scroll", "keydown"] as const;
    const stopWaiting = () => events.forEach((e) => window.removeEventListener(e, tryPlay));
    events.forEach((e) => window.addEventListener(e, tryPlay, { passive: true }));
    tryPlay();
    return stopWaiting;
  }, []);
  return (
    <div aria-hidden className={`brain-video ${className}`}>
      <video ref={ref} className="h-full w-full object-cover" poster="/img/cerebro-poster.jpg" autoPlay muted loop playsInline preload="auto">
        <source src="/img/cerebro.mp4" type="video/mp4" />
        <source src="/img/cerebro.webm" type="video/webm" />
      </video>
    </div>
  );
}
