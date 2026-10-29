import type { Metadata } from "next";
import Link from "next/link";
import { DocPage, type DocSection } from "@/components/doc-page";

export const metadata: Metadata = { title: "Integrações", description: "Com o que a Naya se conecta hoje: WhatsApp, Instagram, EVO, o sistema do seu negócio e o Claude ou o ChatGPT.", alternates: { canonical: "/integracoes" } };

// Só o que funciona hoje. Integrações em estudo ficam fora desta lista até existirem.
const SECTIONS: DocSection[] = [
  {
    title: "Canais de atendimento",
    body: [
      "WhatsApp pela API oficial da Meta: modelos de mensagem aprovados, janela de 24 horas e envio em massa pelas regras da Meta. A Meta cobra por conversa; esse valor é pago a ela.",
      "WhatsApp pelo celular (QR Code): conecta um número do negócio pelo aparelho, sem a API oficial. É uma via não oficial, com riscos próprios (o WhatsApp pode limitar ou bloquear o número), por isso pede o seu aceite e um número dedicado.",
      "Instagram: mensagens diretas da conta profissional do negócio, conectada pelo login do Instagram.",
    ],
  },
  {
    title: "Sistemas do negócio",
    body: [
      "EVO (W12), para academias: a Naya lê o EVO uma vez por dia. Os alunos viram contatos, e as cobranças recusadas entram na lista de Cobranças, que sai com a sua aprovação. Só leitura: a Naya não muda nada no EVO.",
      <p key="wh" className="max-w-[40rem] text-[1.125rem] leading-[1.65]">Qualquer outro sistema que permita integração avisa a Naya por webhook (cobrança falhou ou paga, checkout abandonado, aviso personalizado). Como fazer: <Link href="/desenvolvedores#avisos" className="underline underline-offset-4">API e desenvolvedores</Link>.</p>,
    ],
  },
  {
    title: "Assistentes de IA",
    body: [
      <p key="mcp" className="max-w-[40rem] text-[1.125rem] leading-[1.65]">Claude e ChatGPT, pelo conector MCP da Naya: você consulta a sua empresa de dentro do assistente que já usa. Detalhes em <Link href="/desenvolvedores#mcp" className="underline underline-offset-4">API e desenvolvedores</Link>.</p>,
    ],
  },
  {
    title: "E-mail",
    body: [
      "O resumo do dia, o e-mail marketing e as campanhas por e-mail saem com o remetente da sua empresa, com descadastro em cada mensagem.",
    ],
  },
];

export default function Integrations() {
  return <DocPage title="Integrações" lead="Com o que a Naya se conecta hoje. A lista só tem o que já funciona." sections={SECTIONS} />;
}
