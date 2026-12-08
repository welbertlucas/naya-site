// Regras do formulário de interesse comercial (sem servidor nem navegador: valem no cliente e na rota /api/interesse).
export const UNITS = ["1", "2 a 4", "5 a 9", "10 ou mais"] as const;
export type Units = (typeof UNITS)[number];

export type Lead = { name: string; company: string; whatsapp: string; units: Units; consent: true };
export type LeadErrors = Partial<Record<"name" | "company" | "whatsapp" | "units" | "consent", string>>;

export const LEAD_MAX = { name: 80, company: 80, whatsapp: 20 };

// WhatsApp brasileiro com DDD: só dígitos, com ou sem o 55; 10 dígitos (fixo) ou 11 (celular, começando com 9). Devolve +55DDDNÚMERO ou null.
export function normalizeWhatsapp(raw: string): string | null {
  let d = raw.replace(/\D/g, "");
  if (d.startsWith("55") && (d.length === 12 || d.length === 13)) d = d.slice(2);
  if (d.length !== 10 && d.length !== 11) return null;
  const ddd = Number(d.slice(0, 2));
  if (ddd < 11 || ddd > 99 || d[2] === "0") return null;
  if (d.length === 11 && d[2] !== "9") return null;
  return `+55${d}`;
}

export function isUnits(v: unknown): v is Units { return typeof v === "string" && (UNITS as readonly string[]).includes(v); }

export function validateLead(input: Record<string, unknown>): { ok: true; lead: Lead } | { ok: false; errors: LeadErrors } {
  const errors: LeadErrors = {};
  const str = (k: string, max: number) => (typeof input[k] === "string" ? (input[k] as string).trim().slice(0, max) : "");
  const name = str("name", LEAD_MAX.name), company = str("company", LEAD_MAX.company), whatsapp = str("whatsapp", LEAD_MAX.whatsapp);
  if (name.split(/\s+/).filter(Boolean).length < 2) errors.name = "Escreva o nome completo.";
  if (company.length < 2) errors.company = "Escreva o nome da academia ou do estúdio.";
  const phone = normalizeWhatsapp(whatsapp);
  if (!phone) errors.whatsapp = "Escreva o WhatsApp com DDD, por exemplo (61) 99999-9999.";
  if (!isUnits(input.units)) errors.units = "Escolha a quantidade de unidades.";
  if (input.consent !== true && input.consent !== "on") errors.consent = "Precisamos da sua autorização para entrar em contato.";
  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, lead: { name, company, whatsapp: phone!, units: input.units as Units, consent: true } };
}

// Limite por origem (melhor esforço: a memória do servidor some entre instâncias; serve para frear repetição, não é a única proteção).
export function createRateLimit(max: number, windowMs: number, now: () => number = Date.now) {
  const hits = new Map<string, number[]>();
  return (key: string): boolean => {
    const t = now(), from = t - windowMs;
    const list = (hits.get(key) ?? []).filter((x) => x > from);
    if (list.length >= max) { hits.set(key, list); return false; }
    list.push(t); hits.set(key, list);
    if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((x) => x > from)) hits.delete(k);
    return true;
  };
}

export const LEAD_SUCCESS = "Recebemos seus dados! Nossa equipe entrará em contato pelo WhatsApp para apresentar a Naya e orientar você sobre os próximos passos.";
export const LEAD_NOT_CONFIGURED = "O envio por este formulário ainda não está ativo. Escreva para dev@naya.ia.br que a gente responde.";
export const LEAD_FAILED = "Não conseguimos registrar o seu contato agora. Tente de novo em instantes ou escreva para dev@naya.ia.br.";
