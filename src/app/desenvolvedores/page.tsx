import type { Metadata } from "next";
import { Code, DocPage, type DocSection } from "@/components/doc-page";
import { APP, CONTACT_EMAIL } from "@/content";

export const metadata: Metadata = { title: "API e desenvolvedores", description: "Como o sistema do seu negócio avisa a Naya e como ler a Naya a partir do Claude ou do ChatGPT.", alternates: { canonical: "/desenvolvedores" } };

// Só o que existe hoje no sistema (app.naya.ia.br): o webhook de avisos (Configurações > Integrações) e o conector MCP. Nada de API pública além disso.
const SECTIONS: DocSection[] = [
  {
    id: "avisos",
    title: "Webhook de avisos: o seu sistema avisa a Naya",
    body: [
      "O sistema do seu negócio (financeiro, vendas, checkout) manda um aviso para a Naya quando algo acontece: uma cobrança falhou ou foi paga, um checkout foi abandonado, ou um aviso personalizado. A Naya registra o aviso, liga ao contato pelo telefone e mostra tudo em Configurações > Integrações. Nenhuma mensagem sai só por causa do aviso: o que a Naya faz com ele (por exemplo, a lista de Cobranças) passa pela sua aprovação.",
      "O endereço e a chave da integração são criados no painel, em Configurações > Integrações. Cada integração tem a sua chave; a empresa vem do endereço, nunca do corpo do aviso.",
      <Code key="req">{`POST https://app.naya.ia.br/api/integracoes/<id-da-integracao>/avisos
Content-Type: application/json
X-Naya-Data: 1761782400            (hora do envio, em segundos desde 1970)
X-Naya-Assinatura: <hex>           (HMAC-SHA256 de "{X-Naya-Data}.{corpo}", com a chave)

{
  "id": "cobranca-8841",
  "tipo": "cobranca.falhou",
  "contato": { "telefone": "+5527999999999", "nome": "Carla" },
  "dados": { "valor": "129,90", "vencimento": "2026-10-30", "plano": "Mensal", "link": "https://pagamentos.suaempresa.com.br/abc" }
}`}</Code>,
      "Tipos aceitos: cobranca.falhou, cobranca.paga, checkout.abandonado e aviso.personalizado. O campo id evita avisos repetidos. Se o telefone não for de um contato da empresa, o aviso fica registrado como não reconhecido. O painel mostra cada aviso recebido e o que aconteceu com ele.",
    ],
  },
  {
    id: "mcp",
    title: "Conector MCP: a Naya dentro do Claude ou do ChatGPT",
    body: [
      "A Naya tem um conector MCP (Model Context Protocol). Com ele, você consulta a sua empresa a partir do Claude ou do ChatGPT: o que o Cérebro sabe, um contato, quem está esperando resposta, o resumo do dia, aniversariantes, serviços e equipe.",
      "Cada pessoa da equipe tem um endereço próprio, com um código secreto: a IA só vê a empresa dessa pessoa e só o que o perfil dela pode ver. As ferramentas são de leitura; as poucas que mudam algo pedem confirmação.",
      `Para ativar o conector na sua empresa, escreva para ${CONTACT_EMAIL}.`,
    ],
  },
  {
    title: "Canais e sistemas",
    body: [
      "A Naya atende pelo WhatsApp (API oficial da Meta ou pelo celular, por QR Code, com o seu aceite) e pelo Instagram. Para academias, lê o EVO (W12) uma vez por dia. A lista completa está em Integrações.",
      <p key="app" className="max-w-[40rem] text-[1.125rem] leading-[1.65]">Tudo isso se configura no painel, em <a href={`${APP}/login`} className="underline underline-offset-4">app.naya.ia.br</a>.</p>,
    ],
  },
];

export default function Developers() {
  return <DocPage title="API e desenvolvedores" lead="Duas portas: o seu sistema avisa a Naya por webhook, e você lê a Naya a partir do Claude ou do ChatGPT pelo conector MCP." sections={SECTIONS} />;
}
