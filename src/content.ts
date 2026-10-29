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

// O plano da Naya (texto do dono, 29/10/2026): um plano só, por unidade e por mês, mais a implantação paga uma vez. Valores em reais.
// Cada item só afirma o que o produto faz hoje; "apart" explica o que a empresa paga a terceiros (IA pelo provedor com a própria chave, decisão D0; tarifas da Meta no WhatsApp oficial).
export const PLAN = {
  monthly: 599,
  setup: 997,
  included: [
    { t: "Usuários ilimitados", d: "Adicione toda a sua equipe à Naya, sem pagar por usuário adicional." },
    { t: "Atendimento automatizado 24 horas", d: "Responda seus clientes mesmo quando sua equipe não está disponível." },
    { t: "Inteligência artificial à sua escolha", d: "Conecte suas próprias contas e APIs de OpenAI (ChatGPT), Anthropic (Claude) ou Google (Gemini), conforme a compatibilidade dos recursos." },
    { t: "Cérebro da Naya", d: "Uma base de conhecimento exclusiva para o seu negócio, construída com suas informações e validada por você, para respostas alinhadas à realidade da sua empresa." },
    { t: "Pergunte à Naya", d: "Uma barra de pesquisa inteligente para consultar informações do seu negócio em linguagem natural, sem navegar por várias telas." },
    { t: "Naya + Claude via MCP", d: "Conecte a Naya ao Claude pelo Model Context Protocol (MCP) e consulte os recursos e as informações da plataforma de dentro dele." },
    { t: "Atendimento multilíngue", d: "Comunicação em português, inglês e espanhol, por texto e áudio, conforme os recursos habilitados." },
    { t: "Transferência para atendimento humano", d: "A Naya identifica situações que precisam da sua equipe e direciona a conversa para uma pessoa." },
    { t: "Recuperação de oportunidades", d: "Retome conversas com contatos que demonstraram interesse, pediram informações ou deixaram de responder, conforme os fluxos configurados." },
    { t: "Pesquisas de satisfação", d: "Acompanhe a experiência dos clientes e identifique oportunidades de melhoria." },
    { t: "CRM e gestão de contatos", d: "Organize conversas, contatos e etiquetas em um único ambiente." },
    { t: "Painel de gestão", d: "Acompanhe as informações relevantes para administrar o atendimento e o relacionamento com seus clientes." },
    { t: "Integrações com outros sistemas", d: "Conecte a Naya às ferramentas do seu negócio, conforme a disponibilidade e a compatibilidade técnica." },
  ],
  tagline: "Uma plataforma. Muitas possibilidades.",
  taglineText: "A Naya reúne atendimento inteligente, conhecimento empresarial, gestão de contatos e recursos de produtividade em um único ambiente.",
  priceNote: "Por unidade, por mês. Sem cobrança adicional por usuário e sem descontos por volume: cada unidade contratada tem o mesmo valor mensal.",
  setupIncludes: "Conectamos o WhatsApp e o Instagram, treinamos o Cérebro com você e deixamos a sua equipe pronta para usar.",
  apartTitle: "Sobre os custos de IA e integrações",
  apart: [
    "A mensalidade cobre o acesso à Naya e às funcionalidades incluídas no plano.",
    "Para usar os recursos de IA com provedores externos, você conecta suas próprias contas e credenciais de API dos serviços compatíveis, como OpenAI (ChatGPT), Anthropic (Claude) ou Google (Gemini). O consumo dessas APIs é cobrado diretamente pelos respectivos fornecedores.",
    "No WhatsApp pela API oficial da Meta, podem existir tarifas adicionais conforme as regras vigentes e a utilização do serviço.",
    "Você mantém o controle sobre suas contas e seus custos de consumo, sem pagar à Naya uma margem adicional sobre o uso dessas APIs.",
  ],
};

// Rodapé do site: só páginas que existem. Termos de uso ainda não existem (F46 no repositório do sistema): entram aqui quando o advogado aprovar.
export const FOOTER: { label: string; href: string }[] = [
  { label: "API e desenvolvedores", href: "/desenvolvedores" },
  { label: "Integrações", href: "/integracoes" },
  { label: "Privacidade", href: "/privacidade" },
];
