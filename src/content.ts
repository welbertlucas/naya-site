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
  { id: "conhecimento", time: "09:30", label: "Aprende a sua academia", tempo: "dia" },
  { id: "gente", time: "12:40", label: "Chama a equipe", tempo: "dia" },
  { id: "retorno", time: "16:00", label: "Volta a falar", tempo: "tarde" },
  { id: "satisfacao", time: "19:30", label: "Pergunta como foi", tempo: "entardecer" },
  { id: "fim", time: "03:12", label: "Fale com a Naya", tempo: "noite" }, // o dia recomeça: a mesma hora do início
  { id: "planos", time: "11:00", label: "Quanto custa", tempo: "dia" }, // céu claro (fim da manhã), para ler o plano; o rodapé (privacidade e links) vem depois, sem hora

];

// O mapa da Naya: cada grupo é um menu (título grande, leva à seção) com submenus pequenos. x e y são % do quadro; só afirma o que o produto faz hoje.
export type MapItem = { t: string; x: number; y: number };
export type MapGroup = { id: string; title: string; href: string; x: number; y: number; items: MapItem[] };
export const MAP: MapGroup[] = [
  { id: "atende", title: "Atende", href: "#madrugada", x: 25, y: 20, items: [
    { t: "WhatsApp", x: 8, y: 9 }, { t: "Português, inglês e espanhol", x: 34, y: 6 }, { t: "Entende e responde áudio", x: 7, y: 33 }, { t: "Instagram", x: 38, y: 33 },
  ] },
  { id: "aprende", title: "Aprende a academia", href: "#conhecimento", x: 75, y: 20, items: [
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

// O plano da Naya (versão final do dono, 29/10/2026): um plano só, por unidade e por mês, mais a implantação paga uma vez. Valores em reais.
// Seis blocos de funcionalidades com o que o dono de um negócio compra. Cada item só afirma o que o produto faz hoje. "ai" explica a IA com as chaves da própria empresa
// (decisão D0) e os custos externos (provedor de IA, tarifas da Meta no WhatsApp oficial): sempre visível em resumo, com o detalhe num expansor.
export const PLAN = {
  monthly: 599,
  setup: 997,
  subtitle: "WhatsApp, Instagram e chat interno da equipe em um único lugar. Atendimento inteligente, automação e organização para a sua academia.",
  perDay: "Menos de R$ 20 por dia.",
  users: "Usuários ilimitados, sem cobrança adicional por acesso.",
  setupIncludes: "Nossa equipe acompanha você durante toda a implantação, ajudando a configurar os canais, estruturar o Cérebro da Naya e preparar sua equipe para começar.",
  features: [
    { t: "WhatsApp + Instagram + chat interno. Tudo em um só lugar.", d: "Centralize as conversas dos seus canais de atendimento e a comunicação interna da equipe em um único ambiente, com mais organização e visibilidade da operação.",
      note: "Instagram: a conexão de novas contas depende da aprovação do app da Naya pela Meta, em andamento." },
    { t: "Cérebro da Naya", d: "Uma base de conhecimento construída com as informações da sua academia e validada por você, para orientar as respostas da inteligência artificial." },
    { t: "Pergunte à Naya", d: "Encontre informações da sua academia usando linguagem natural, sem precisar navegar por várias telas." },
    { t: "Atendimento inteligente 24 horas", d: "Automatize respostas, atenda em diferentes idiomas e direcione conversas para sua equipe quando necessário, conforme os canais e recursos habilitados." },
    { t: "Mais oportunidades retomadas", d: "Recupere conversas com pessoas que demonstraram interesse e deixaram de responder, conforme os fluxos configurados." },
    { t: "Toda a equipe conectada", d: "Usuários ilimitados, CRM, gestão de contatos, etiquetas, pesquisas de satisfação e painel de gestão." },
  ],
  ai: {
    title: "Sua IA, suas escolhas.",
    text: "Conecte suas próprias APIs compatíveis de OpenAI (ChatGPT), Anthropic (Claude) ou Google (Gemini). A Naya também oferece integração com Claude via MCP, dentro das capacidades disponibilizadas pela integração.",
    costs: "Os recursos de IA utilizam as credenciais do cliente e o consumo é cobrado diretamente pelos fornecedores. O WhatsApp pela API oficial da Meta pode envolver tarifas adicionais.",
    moreTitle: "Sobre os custos de IA e integrações",
    more: [
      "A mensalidade cobre o acesso à Naya e às funcionalidades incluídas no plano.",
      "Para usar os recursos de IA com provedores externos, você conecta suas próprias contas e credenciais de API dos serviços compatíveis. O consumo dessas APIs é cobrado diretamente pelos respectivos fornecedores.",
      "No WhatsApp pela API oficial da Meta, podem existir tarifas adicionais conforme as regras vigentes e a utilização do serviço.",
      "Você mantém o controle sobre suas contas e seus custos de consumo, sem pagar à Naya uma margem adicional sobre o uso dessas APIs.",
    ],
  },
};

// Rodapé do site: só páginas que existem. Termos de uso ainda não existem (F46 no repositório do sistema): entram aqui quando o advogado aprovar.
export const FOOTER: { label: string; href: string }[] = [
  { label: "API e desenvolvedores", href: "/desenvolvedores" },
  { label: "Integrações", href: "/integracoes" },
  { label: "Privacidade", href: "/privacidade" },
];
