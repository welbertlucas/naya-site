import type { Metadata } from "next";
import { DocPage, type DocSection } from "@/components/doc-page";
import { CONTACT_EMAIL } from "@/content";

export const metadata: Metadata = { title: "Trabalhe conosco", description: "Como falar com a Naya.ia para trabalhar com a gente.", alternates: { canonical: "/trabalhe-conosco" } };

const SECTIONS: DocSection[] = [
  {
    title: "Como funciona",
    body: [
      "A Naya.ia é um time pequeno construindo uma atendente de IA para negócios de serviço. Não publicamos vagas em lista: quando precisamos de alguém, procuramos primeiro entre quem já escreveu para a gente.",
      <p key="mail" className="max-w-[40rem] text-[1.125rem] leading-[1.65]">Se quiser trabalhar com a gente, escreva para <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Trabalhe conosco")}`} className="underline underline-offset-4">{CONTACT_EMAIL}</a> contando o que você faz e o que gostaria de fazer na Naya. Respondemos a todo mundo.</p>,
    ],
  },
  {
    title: "O que a gente procura",
    body: [
      "Gente que escreve bem em português, que gosta de atender pessoas e que entende o dia a dia de academias, clínicas, estúdios e salões. Para o produto, quem já trabalhou com Next.js, Postgres e integrações com WhatsApp e Instagram.",
    ],
  },
];

export default function Careers() {
  return <DocPage title="Trabalhe conosco" lead="Sem formulário, sem cadastro: um e-mail basta." sections={SECTIONS} />;
}
