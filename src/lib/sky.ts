// O céu do site. Dado o minuto do dia (0 a 1440) dá a altura do sol (só a direção da luz: nem sol nem lua aparecem) e as cores do degradê de reserva,
// usado enquanto o WebGL não carrega ou em aparelhos sem ele. Nos momentos claros o céu fica claro o bastante para o texto escuro (4,5:1); nos escuros, o meio do céu fica escuro.
type RGB = [number, number, number];
type Key = { t: number; sun: number; top: RGB; mid: RGB; bot: RGB };

const hex = (h: string): RGB => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const K = (t: number, sun: number, top: string, mid: string, bot: string): Key => ({ t, sun, top: hex(top), mid: hex(mid), bot: hex(bot) });

// sun: altura do sol (-1 abaixo do horizonte, 1 a pino). Não segue o relógio de verdade: o fim da tarde dura mais para a página mostrar o pôr do sol.
const KEYS: Key[] = [
  K(0, -1, "#060822", "#0c0d34", "#1a1a52"),
  K(300, -0.45, "#0a0d33", "#15165a", "#34308a"),
  K(390, 0.0, "#3b4aa8", "#8a7fd0", "#f2a98f"),
  K(480, 0.45, "#aebdfb", "#d3d9fb", "#f6e1e8"),
  K(720, 1, "#c4d2ff", "#e0e7ff", "#f4f6ff"),
  K(960, 0.5, "#bcb4fb", "#d8d0fb", "#f4dff2"),
  K(1080, 0.05, "#47369f", "#5a46b8", "#f08a7a"),
  K(1170, -0.2, "#241a66", "#33268a", "#9a4f92"),
  K(1260, -0.6, "#10103a", "#1b1a5c", "#2d2a78"),
  K(1440, -1, "#060822", "#0c0d34", "#1a1a52"),
];

const mix = (a: RGB, b: RGB, k: number): RGB => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const css = (c: RGB) => `rgb(${Math.round(c[0])} ${Math.round(c[1])} ${Math.round(c[2])})`;

function segment(minute: number): { a: Key; b: Key; k: number } {
  const m = ((minute % 1440) + 1440) % 1440;
  let i = 0;
  while (i < KEYS.length - 2 && m >= KEYS[i + 1].t) i++;
  const a = KEYS[i], b = KEYS[i + 1];
  return { a, b, k: (m - a.t) / (b.t - a.t) };
}

export const sunAt = (minute: number): number => { const { a, b, k } = segment(minute); return a.sun + (b.sun - a.sun) * k; };

export function skyAt(minute: number): Record<string, string> {
  const { a, b, k } = segment(minute);
  return { "--sky-top": css(mix(a.top, b.top, k)), "--sky-mid": css(mix(a.mid, b.mid, k)), "--sky-bot": css(mix(a.bot, b.bot, k)) };
}

// Estado compartilhado entre o relógio do dia (que manda a hora) e o desenho do céu (que lê a cada quadro).
export const skyState = { minute: 0, sun: -1 };
export function setSkyMinute(minute: number) {
  skyState.minute = minute;
  skyState.sun = sunAt(minute);
  if (typeof window !== "undefined") window.dispatchEvent(new Event("naya:sky"));
}
