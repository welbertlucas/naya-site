import type { Metadata } from "next";
import Link from "next/link";
import { APP, CONTACT_EMAIL } from "@/content";

export const metadata: Metadata = { title: "Política de privacidade", description: "Como o site da Naya.ia e a Naya tratam dados pessoais.", alternates: { canonical: "/privacidade" } };

// Esta página tem duas partes. A primeira é deste site. A segunda REPETE a política do sistema (app.naya.ia.br/privacidade), que a Meta exige para o WhatsApp e o Instagram: o texto e o
// âncora #exclusao são os mesmos. Exceção: aqui "Quem somos" não lista segmentos (o dono pediu para o site não citar nenhum); a política do sistema ainda os lista, e vale alinhar. Se uma mudar, a outra muda junto (a fonte é src/app/privacidade/page.tsx do repositório do sistema).
const UPDATED = "7 de dezembro de 2026";

type Section = { id?: string; title: string; body: string[] };

const SITE: Section[] = [
  {
    title: "Este site",
    body: [
      "O site www.naya.ia.br não usa cookies de rastreamento nem ferramentas de análise de visitas. As fontes são entregues pelo próprio site, sem chamar servidores de terceiros.",
      "O único formulário do site é o de interesse comercial (\"Quero conhecer a Naya\"). Ele pede nome completo, nome da empresa, WhatsApp com DDD e quantidade de unidades, e só é enviado com a sua autorização marcada por você. Usamos esses dados apenas para entrar em contato pelo WhatsApp e apresentar a Naya; eles chegam por e-mail à nossa equipe e ficam guardados só pelo tempo da conversa comercial. Para corrigir ou apagar, escreva para dev@naya.ia.br. Base legal: o seu consentimento, que você pode retirar a qualquer momento.",
      "Como qualquer site, o servidor que o hospeda registra dados técnicos de acesso, como o endereço IP e o navegador, para o site funcionar e para a segurança.",
      `Se você nos escrever por e-mail (${CONTACT_EMAIL}), usamos o que você enviar só para responder.`,
    ],
  },
];

const SISTEMA: Section[] = [
  {
    title: "Quem somos",
    body: [
      "A Naya.ia é uma atendente de inteligência artificial usada por academias e estúdios para responder os clientes pelo WhatsApp e Instagram.",
      "Quando você conversa com uma empresa que usa a Naya.ia, essa empresa é a responsável pelos seus dados (controladora, pela LGPD). A Naya.ia trata os dados em nome dela (operadora), só para fazer o atendimento.",
    ],
  },
  {
    title: "Quais dados usamos",
    body: [
      "Nome e foto de perfil que o aplicativo de mensagens informa, seu número de telefone ou identificador no canal, as mensagens, áudios e imagens que você envia, e o seu pedido para falar com a equipe da empresa.",
      "Não pedimos nem guardamos dados de saúde na memória do cliente. Não vendemos seus dados e não usamos suas conversas para anúncios.",
    ],
  },
  {
    title: "Para que usamos",
    body: [
      "Responder suas perguntas, mostrar serviços, preços e horários, fazer follow-up com você, e passar a conversa para a equipe da empresa quando você quiser combinar um horário ou quando preciso.",
      "Para entender e responder, partes da conversa podem ser processadas por provedores de inteligência artificial, tradução e voz (por exemplo Anthropic, OpenAI, Google e Microsoft Azure), só durante o atendimento.",
    ],
  },
  {
    title: "Onde ficam e por quanto tempo",
    body: [
      "Os dados ficam em servidores no Brasil (São Paulo), com acesso restrito à empresa que te atende. Senhas e chaves de acesso ficam criptografadas.",
      "Guardamos as conversas enquanto a empresa usar a Naya.ia ou até você pedir para apagar.",
    ],
  },
  {
    id: "exclusao",
    title: "Seus direitos e como apagar seus dados",
    body: [
      "Para não receber mais mensagens automáticas, envie SAIR na conversa.",
      "Para ver, corrigir ou apagar seus dados, envie na própria conversa “quero apagar meus dados” ou peça diretamente à empresa que te atende. A equipe dela apaga seu contato, suas conversas e sua memória de cliente em até 15 dias.",
    ],
  },
];

const CONTATO: Section = {
  title: "Falar com a gente sobre privacidade",
  body: [
    `Dúvidas sobre esta política, sobre este site ou sobre a Naya.ia: escreva para ${CONTACT_EMAIL}. Pedidos sobre as suas conversas com uma empresa específica são atendidos por essa empresa, como descrito acima.`,
    "Quando esta política mudar, a data no topo mostra a última atualização.",
  ],
};

function Block({ s }: { s: Section }) {
  return (
    <section id={s.id} aria-labelledby={`h-${s.id ?? s.title}`} className="flex flex-col gap-3">
      <h3 id={`h-${s.id ?? s.title}`} className="display text-xl font-semibold">{s.title}</h3>
      {s.body.map((p) => <p key={p} className="max-w-[40rem] text-[1.125rem] leading-[1.65]">{p}</p>)}
    </section>
  );
}

export default function Privacy() {
  return (
    <div data-tempo="dia" className="min-h-screen bg-ground text-ink">
      <main className="mx-auto flex max-w-3xl flex-col gap-12 px-6 py-12 sm:px-8 sm:py-20">
        <header className="flex flex-col gap-4">
          <Link href="/" className="display flex w-fit items-center gap-2 text-lg font-bold">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/naya-mark.png" alt="" width={28} height={28} className="h-7 w-auto" />
            Naya.ia
          </Link>
          <h1 className="display text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-[1.02]">Política de privacidade</h1>
          <p className="text-muted">Atualizada em {UPDATED}.</p>
          <p className="max-w-[40rem] text-[1.125rem] leading-[1.65] text-muted">
            Duas partes: o que este site faz com os seus dados e como a Naya trata os dados de quem conversa com as academias e os estúdios que a usam.
          </p>
        </header>

        <div className="flex flex-col gap-12">
          <h2 className="display border-b border-line pb-2 text-2xl font-bold">Sobre o site</h2>
          {SITE.map((s) => <Block key={s.title} s={s} />)}
        </div>

        <div className="flex flex-col gap-12">
          <h2 className="display border-b border-line pb-2 text-2xl font-bold">Sobre o atendimento da Naya</h2>
          {SISTEMA.map((s) => <Block key={s.title} s={s} />)}
          <Block s={CONTATO} />
        </div>

        <footer className="flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-muted">
          <Link href="/" className="underline-offset-4 hover:text-ink hover:underline">Voltar ao site</Link>
          <a href={`${APP}/privacidade`} className="underline-offset-4 hover:text-ink hover:underline">Esta política no sistema</a>
        </footer>
      </main>
    </div>
  );
}
