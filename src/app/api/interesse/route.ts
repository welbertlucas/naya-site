import { createRateLimit, LEAD_FAILED, LEAD_NOT_CONFIGURED, LEAD_SUCCESS, validateLead } from "@/lib/lead-rules";

// Formulário de interesse comercial do site. Recebe o pedido, valida e manda um e-mail para a equipe da Naya pelo Resend (HTTP, sem SDK).
// Só responde "recebido" depois que o Resend aceitou o e-mail. Sem RESEND_API_KEY e LEADS_TO configurados na Vercel, responde 503 e o site avisa que o envio não está ativo.
// Proteções: corpo de até 4 KB, campo-armadilha (bots preenchem), limite por IP (melhor esforço, em memória) e nenhum dado além dos quatro campos.
export const runtime = "nodejs";
const MAX_BODY = 4096;
const allow = createRateLimit(5, 10 * 60 * 1000); // 5 envios por IP a cada 10 minutos
const RESEND = "https://api.resend.com/emails";

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function POST(request: Request) {
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY) return Response.json({ ok: false, message: LEAD_FAILED }, { status: 413 });
  const text = await request.text();
  if (text.length > MAX_BODY) return Response.json({ ok: false, message: LEAD_FAILED }, { status: 413 });
  let body: Record<string, unknown>;
  try { body = JSON.parse(text) as Record<string, unknown>; } catch { return Response.json({ ok: false, message: LEAD_FAILED }, { status: 400 }); }
  if (typeof body.site === "string" && body.site.length > 0) return Response.json({ ok: true, message: LEAD_SUCCESS }); // armadilha: bot preencheu; finge aceitar, não envia
  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local";
  if (!allow(ip)) return Response.json({ ok: false, message: "Muitos envios seguidos. Espere alguns minutos e tente de novo." }, { status: 429 });
  const v = validateLead(body);
  if (!v.ok) return Response.json({ ok: false, errors: v.errors }, { status: 422 });

  const key = (process.env.RESEND_API_KEY ?? "").trim(), to = (process.env.LEADS_TO ?? "").trim(), from = (process.env.LEADS_FROM ?? "").trim();
  if (!key || !to || !from) return Response.json({ ok: false, message: LEAD_NOT_CONFIGURED }, { status: 503 });

  const { lead } = v;
  const lines = [`Nome: ${lead.name}`, `Empresa: ${lead.company}`, `WhatsApp: ${lead.whatsapp}`, `Unidades: ${lead.units}`, `Autorizou contato pelo WhatsApp: sim`, `Origem: www.naya.ia.br (formulário de interesse)`];
  let res: Response;
  try {
    res = await fetch(RESEND, {
      method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], subject: `Interesse na Naya: ${lead.company}`, text: lines.join("\n"), html: `<p>${lines.map(esc).join("<br>")}</p>` }),
      signal: AbortSignal.timeout(10_000),
    });
  } catch { return Response.json({ ok: false, message: LEAD_FAILED }, { status: 502 }); }
  if (!res.ok) {
    // Só o motivo do Resend, sem a chave nem os dados do lead: aparece nos logs da Vercel para diagnosticar (ex.: domínio do remetente não verificado).
    const why = (await res.text().catch(() => "")).slice(0, 300);
    console.error(`interesse: o Resend recusou o e-mail (HTTP ${res.status}): ${why}`);
    return Response.json({ ok: false, message: LEAD_FAILED }, { status: 502 });
  }
  return Response.json({ ok: true, message: LEAD_SUCCESS });
}
