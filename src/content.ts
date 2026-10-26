// Conteúdo do site (www.naya.ia.br). Tudo que aparece aqui precisa ser verdade no produto de hoje (docs/AUDITORIA_FUNCIONAL_NAYA.md, no repositório do sistema):
// WhatsApp é o canal principal; Instagram ainda está em validação; o piloto não cobra. Exemplos de conversa são identificados como exemplo na tela.

export const APP = "https://app.naya.ia.br";

// Contato do piloto e de privacidade, definido pelo dono em 26/10/2026. Telefone e WhatsApp ficam de fora de propósito.
export const CONTACT_EMAIL = "dev@naya.ia.br";
export const pilotHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Quero participar do piloto da Naya")}`;

export type Tempo = "noite" | "manha" | "dia" | "tarde" | "entardecer";
export type Moment = { id: string; time: string; label: string; tempo: Tempo };

// Os momentos do dia, na ordem da página. O relógio lateral e o fundo seguem esta lista.
export const MOMENTS: Moment[] = [
  { id: "madrugada", time: "03:12", label: "Responde na hora", tempo: "noite" },
  { id: "resumo", time: "08:00", label: "O dia já resumido", tempo: "manha" },
  { id: "conhecimento", time: "09:30", label: "Aprende o seu negócio", tempo: "dia" },
  { id: "agenda", time: "11:00", label: "Agenda e lembra", tempo: "dia" },
  { id: "gente", time: "12:40", label: "Chama a equipe", tempo: "dia" },
  { id: "retorno", time: "16:00", label: "Volta a falar", tempo: "tarde" },
  { id: "satisfacao", time: "19:30", label: "Pergunta como foi", tempo: "entardecer" },
  { id: "segmentos", time: "21:30", label: "Para quem é", tempo: "noite" },
  { id: "fim", time: "23:50", label: "Fale com a Naya", tempo: "noite" },
];

export const SEGMENTS = [
  { name: "Clínicas", text: "Dúvidas sobre procedimentos, preparo e retorno, sem prometer o que só a equipe pode dizer." },
  { name: "Estéticas e salões", text: "Serviços, preços e horários na hora, e quem pediu valor volta para a conversa." },
  { name: "Academias e estúdios", text: "Planos, modalidades, horários e regras da casa, com o tom da sua academia." },
  { name: "Pousadas", text: "Perguntas sobre estadia e regras respondidas à noite, quando o cliente decide." },
];
