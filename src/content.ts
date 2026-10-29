// Conteúdo do site (www.naya.ia.br). Tudo que aparece aqui precisa ser verdade no produto de hoje (docs/AUDITORIA_FUNCIONAL_NAYA.md, no repositório do sistema):
// Atende pelo WhatsApp e pelo Instagram (validado com a Meta em 26/10/2026). O piloto fica fora do site. O preço entrou no site por decisão do dono em 29/10/2026 (PLAN abaixo). Exemplos de conversa são identificados como exemplo na tela.

export const APP = "https://app.naya.ia.br";

// Contato do site e de privacidade, definido pelo dono em 26/10/2026. Telefone e WhatsApp ficam de fora de propósito.
export const CONTACT_EMAIL = "dev@naya.ia.br";

export type Tempo = "noite" | "manha" | "dia" | "tarde" | "entardecer";
export type Moment = { id: string; time: string; label: string; tempo: Tempo };

// Os momentos do dia, na ordem da página. O relógio lateral e o fundo seguem esta lista.
export const MOMENTS: Moment[] = [
  { id: "madrugada", time: "03:12", label: "Responde na hora", tempo: "noite" },
  { id: "naya", time: "05:30", label: "Conheça a Naya", tempo: "noite" },
  { id: "resumo", time: "08:00", label: "O dia já resumido", tempo: "manha" },
  { id: "conhecimento", time: "09:30", label: "Aprende o seu negócio", tempo: "dia" },
  { id: "gente", time: "12:40", label: "Chama a equipe", tempo: "dia" },
  { id: "retorno", time: "16:00", label: "Volta a falar", tempo: "tarde" },
  { id: "satisfacao", time: "19:30", label: "Pergunta como foi", tempo: "entardecer" },
  { id: "fim", time: "23:50", label: "Fale com a Naya", tempo: "noite" },
  { id: "planos", time: "23:59", label: "Quanto custa", tempo: "noite" }, // o dia fecha a conta; o rodapé (privacidade e links) vem depois, sem hora

];

// O mapa da Naya: cada grupo é um menu (título grande, leva à seção) com submenus pequenos. x e y são % do quadro; só afirma o que o produto faz hoje.
export type MapItem = { t: string; x: number; y: number };
export type MapGroup = { id: string; title: string; href: string; x: number; y: number; items: MapItem[] };
export const MAP: MapGroup[] = [
  { id: "atende", title: "Atende", href: "#madrugada", x: 25, y: 20, items: [
    { t: "WhatsApp", x: 8, y: 9 }, { t: "Português, inglês e espanhol", x: 34, y: 6 }, { t: "Entende e responde áudio", x: 7, y: 33 }, { t: "Instagram", x: 38, y: 33 },
  ] },
  { id: "aprende", title: "Aprende o negócio", href: "#conhecimento", x: 75, y: 20, items: [
    { t: "Serviços e preços", x: 91, y: 8 }, { t: "Horários", x: 62, y: 7 }, { t: "Modalidades e grade de aulas", x: 90, y: 33 }, { t: "Você aprova o que ela sabe", x: 62, y: 33 },
  ] },
  { id: "equipe", title: "Chama a equipe", href: "#gente", x: 12, y: 58, items: [
    { t: "Avisa que é uma IA", x: 8, y: 44 }, { t: "Passa para uma pessoa", x: 25, y: 46 }, { t: "Não promete desconto", x: 9, y: 73 }, { t: "Confirma antes de inventar", x: 32, y: 72 },
  ] },
  { id: "retorno", title: "Volta a falar", href: "#retorno", x: 88, y: 58, items: [
    { t: "Quem sumiu", x: 92, y: 44 }, { t: "Follow-up", x: 76, y: 46 }, { t: "Qualifica leads", x: 91, y: 73 }, { t: "Pesquisa de satisfação", x: 68, y: 72 },
  ] },
  { id: "resumo", title: "Resume o dia", href: "#resumo", x: 30, y: 87, items: [
    { t: "E-mail com as conversas", x: 11, y: 94 }, { t: "Novos contatos", x: 30, y: 100 }, { t: "Quem espera resposta", x: 40, y: 93 },
  ] },
  { id: "sistema", title: "Fala com o seu sistema", href: "#retorno", x: 71, y: 87, items: [
    { t: "Avisos do seu sistema", x: 89, y: 94 }, { t: "Se ele permitir integração", x: 72, y: 100 }, { t: "Registra cada aviso", x: 61, y: 93 },
  ] },
];

// O plano da Naya (decisão do dono, 29/10/2026): um plano só, mensal, mais a implantação paga uma vez. Valores em reais.
// "included" só afirma o que o produto faz hoje; "apart" é o que a empresa paga a terceiros (IA pelo provedor com a chave da própria empresa, decisão D0; tarifas da Meta no WhatsApp oficial).
export const PLAN = {
  monthly: 599,
  setup: 997,
  included: [
    "Atendimento 24 horas no WhatsApp e no Instagram",
    "Responde em português, inglês e espanhol, em texto e em áudio",
    "Cérebro da Naya treinado com o seu negócio, com a sua aprovação",
    "Chama a sua equipe quando o assunto pede uma pessoa",
    "Volta a falar com quem pediu preço e sumiu, faltou ou parou de responder",
    "Pesquisa de satisfação depois do atendimento",
    "Resumo do dia por e-mail, no horário que você escolher",
    "Painel para você e a sua equipe",
    "Integração com o sistema do seu negócio, quando ele permite",
  ],
  setupIncludes: "Conectamos o WhatsApp e o Instagram, treinamos o Cérebro com você e deixamos a sua equipe pronta para usar.",
  apart: [
    "O uso da IA é pago por você ao provedor (Anthropic, OpenAI ou Google), com a sua própria chave. A Naya mostra o consumo no painel.",
    "No WhatsApp oficial, a Meta cobra por conversa; esse valor é pago à Meta.",
  ],
};

// Rodapé do site: só páginas que existem. Termos de uso ainda não existem (F46 no repositório do sistema): entram aqui quando o advogado aprovar.
export const FOOTER: { title: string; links: { label: string; href: string }[] }[] = [
  { title: "Naya", links: [{ label: "Entrar", href: `${APP}/login` }, { label: "Quanto custa", href: "#planos" }, { label: "Privacidade", href: "/privacidade" }] },
  { title: "Desenvolvedores", links: [{ label: "API e desenvolvedores", href: "/desenvolvedores" }, { label: "Integrações", href: "/integracoes" }] },
  { title: "Empresa", links: [{ label: "Trabalhe conosco", href: "/trabalhe-conosco" }, { label: "Fale com a gente", href: `mailto:${CONTACT_EMAIL}` }] },
];
