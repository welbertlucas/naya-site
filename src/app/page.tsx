import { DayClock } from "@/components/day-clock";
import { BrainVideo } from "@/components/brain-video";
import { NayaMap } from "@/components/naya-map";
import { HandsScroll } from "@/components/hands-scroll";
import { LiveTranscript } from "@/components/live-transcript";
import { type Line, Transcript } from "@/components/transcript";
import Link from "next/link";
import { APP, CONTACT_EMAIL, FOOTER, MOMENTS, PLAN } from "@/content";

// Site da Naya (www.naya.ia.br): a página é um dia de 24 horas. Cada seção é um momento (relógio e cores mudam ao rolar). Só afirma o que o produto faz hoje.
const HERO: Line[] = [
  { at: "03:12", who: "cliente", text: "Oi, vocês atendem aos sábados?" },
  { at: "03:12", who: "naya", text: "Oi! Atendemos, sim, das 8h às 14h. Posso ajudar com mais alguma coisa?" },
];
const GENTE: Line[] = [
  { at: "12:38", who: "cliente", text: "Dá para ter um desconto maior?" },
  { at: "12:38", who: "naya", text: "Desconto é uma decisão da nossa equipe. Vou chamar alguém para falar com você agora." },
  { at: "12:41", who: "equipe", text: "Oi! Aqui é a Marina. Vi a sua conversa e já te ajudo com isso." },
];
const SATISFACAO: Line[] = [
  { at: "19:30", who: "naya", text: "Oi, Carla! Como foi o atendimento de hoje? Responda em um minuto: naya.ia.br/p/8f2k" },
  { at: "19:41", who: "cliente", text: "Respondi! Dei 10, a Marina foi ótima." },
];
const FIM: Line[] = [
  { at: "03:12", who: "cliente", text: "Oi! Vocês abrem no domingo?" },
  { at: "03:12", who: "naya", text: "Oi! Aos domingos abrimos das 8h às 12h. Posso ajudar com mais alguma coisa?" },
];
const RETORNO: Line[] = [
  { at: "16:00", who: "naya", text: "Oi, Carla! Ontem você perguntou o valor do nosso serviço. Ficou alguma dúvida?" },
  { at: "16:07", who: "cliente", text: "Ficou, sim! Vocês aceitam pagamento parcelado?" },
];

const brl = (n: number) => n.toLocaleString("pt-BR");
const perDay = (PLAN.monthly / 30).toLocaleString("pt-BR", { maximumFractionDigits: 0 });
const h2 = "display max-w-[18ch] text-[clamp(2.125rem,4.4vw,3.5rem)] font-bold leading-[1.02]";
const body = "max-w-[34rem] text-[1.1875rem] leading-[1.65]";
const section = "relative z-10 flex min-h-[85vh] flex-col justify-center gap-7 px-6 py-24 sm:px-12 lg:px-16 xl:px-24";
const btn = "display inline-flex items-center rounded-xl px-6 py-3.5 text-base font-semibold";

export default function Home() {
  const m = Object.fromEntries(MOMENTS.map((x) => [x.id, x.time]));
  return (
    <>
      <a href="#madrugada" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-ground">Ir para o conteúdo</a>
      <DayClock />
      <main className="lg:pl-72">
        <section id="madrugada" aria-labelledby="t-madrugada" className={`${section} overflow-x-clip pt-32 lg:pt-24`}>
          {/* O Cérebro da Naya, grande e saindo pela direita, atrás do texto (como o globo do unitedcarriers.com). */}
          <BrainVideo className="brain-hero pointer-events-none absolute right-[-32vw] top-20 z-0 aspect-square w-[100vw] opacity-70 sm:right-[-18vw] sm:w-[80vw] lg:right-[-7vw] lg:top-1/2 lg:w-[56vw] lg:max-w-[980px] lg:-translate-y-1/2 lg:opacity-100" />
          <h1 id="t-madrugada" className="display max-w-[16ch] text-[clamp(2.75rem,7.4vw,6rem)] font-extrabold leading-[0.96]">
            <span className="sr-only">{m.madrugada}. </span>O cliente pergunta às 3h12. A Naya responde.
          </h1>
          <p className={`${body} text-muted`}>
            A atendente de IA do seu negócio. Ela responde no WhatsApp com o que o Cérebro da Naya aprendeu, qualifica leads, faz follow-up e volta a falar com quem sumiu. Tudo isso enquanto você e sua equipe dormem.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={`${APP}/login`} className={`${btn} bg-accent text-on-accent hover:opacity-90`}>Entrar</a>
          </div>
          <LiveTranscript lines={HERO} />
          <p className="max-w-[34rem] text-sm text-muted">
            Responde em português, inglês e espanhol, entende áudio e responde em áudio. Atende pelo WhatsApp e pelo Instagram.
          </p>
        </section>

        <section id="naya" aria-labelledby="t-naya" className={`${section} gap-10`}>
          {/* Centralizado, como o título das mãos: o mapa é simétrico em volta da marca. */}
          <h2 id="t-naya" className={`${h2} mx-auto max-w-[22ch] text-center`}><span className="sr-only">{m.naya}. </span>Todo o seu atendimento, conectado ao Cérebro da Naya.</h2>
          <NayaMap />
        </section>

        <section id="resumo" aria-labelledby="t-resumo" className={section}>
          <h2 id="t-resumo" className={h2}><span className="sr-only">{m.resumo}. </span>Você acorda e o dia já está resumido.</h2>
          <p className={body}>Enquanto você dorme, a Naya continua trabalhando.</p>
          <p className={body}>
            Quando você acordar, o trabalho da noite já estará organizado: no horário que você escolher, receba um e-mail com o resumo das conversas, os novos contatos e as pessoas que ainda aguardam uma resposta.
          </p>
          <p className={`${body} text-muted`}>Você começa o dia sabendo o que aconteceu e o que precisa da sua atenção.</p>
        </section>

        <section id="conhecimento" aria-labelledby="t-conhecimento" className={section}>
          <h2 id="t-conhecimento" className={h2}><span className="sr-only">{m.conhecimento}. </span>Ela aprende o seu negócio. Você aprova o que ela sabe.</h2>
          <p className={body}>
            Você responde a perguntas sobre serviços, preços, regras, horários e jeito de falar. A Naya organiza o que você escreveu, e nada entra no que ela sabe sem a sua revisão.
          </p>
          <p className={body}>
            Horários e serviços ficam em quadros que você atualiza em um minuto. Mudou o horário? Edite o quadro, e a Naya passa a responder o horário novo.
          </p>
        </section>

        <section id="gente" aria-labelledby="t-gente" className={section}>
          {/* O título fica preso junto com as mãos (centralizado, no eixo delas) e só sobe depois de as mãos terminarem de se aproximar. */}
          <HandsScroll heading={
            <div className="flex flex-col gap-6">
              <h2 id="t-gente" className={h2}><span className="sr-only">{m.gente}. </span>Quando o assunto exige cuidado humano, a Naya chama uma pessoa.</h2>
              <Transcript lines={GENTE} />
              <ul className="flex max-w-[34rem] flex-col gap-2 text-[1.0625rem] leading-[1.55]">
                <li>Quando não sabe, diz que vai confirmar com a equipe. Não inventa.</li>
                <li>Não promete o que é da equipe: desconto, cobrança, orientação de saúde.</li>
                <li>Só o dono decide quem ajuda a preencher e a aprovar o que ela sabe.</li>
              </ul>
            </div>
          } />
        </section>

        <section id="retorno" aria-labelledby="t-retorno" className={section}>
          <h2 id="t-retorno" className={h2}><span className="sr-only">{m.retorno}. </span>Pediu preço e sumiu? Ela volta para a conversa.</h2>
          <p className={body}>Nem todo cliente decide na primeira conversa. A Naya retoma o contato com quem pediu informações, demonstrou interesse, mas parou de responder, ajudando sua empresa a manter oportunidades vivas.</p>
          <Transcript lines={RETORNO} />
          <p className={`${body} text-muted`}>Mais conversas retomadas. Mais oportunidades de negócio.</p>
        </section>

        <section id="satisfacao" aria-labelledby="t-satisfacao" className={section}>
          <h2 id="t-satisfacao" className={h2}><span className="sr-only">{m.satisfacao}. </span>Depois do atendimento, pergunta como foi.</h2>
          <p className={body}>A pesquisa de satisfação sai sozinha depois do atendimento, e as notas chegam ao painel para você acompanhar.</p>
          <Transcript lines={SATISFACAO} />
        </section>

        <section id="fim" aria-labelledby="t-fim" className={`${section} min-h-[90vh]`}>
          <h2 id="t-fim" className="display max-w-[14ch] text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[0.98]"><span className="sr-only">{m.fim}. </span>Amanhã, às 3h12, ela está lá de novo.</h2>
          <Transcript lines={FIM} />
        </section>

        {/* Planos: um plano só. O número é o protagonista (como o relógio), ligado ao dia de 24 horas da página; a lista do que está incluso é uma lista, com filetes, não cartões. */}
        <section id="planos" aria-labelledby="t-planos" className={`${section} gap-10`}>
          <h2 id="t-planos" className={h2}><span className="sr-only">{m.planos}. </span>Seu negócio atendendo 24/7. Mesmo quando você não está.</h2>
          <div className="grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
            <div className="flex flex-col gap-7">
              <p className="flex flex-col gap-1">
                <span className="display tabular text-[clamp(3.5rem,9vw,7rem)] font-extrabold leading-none"><span className="text-[0.4em] font-bold align-top">R$</span>{brl(PLAN.monthly)}</span>
                <span className="display text-xl font-semibold">por mês, por unidade</span>
                <span className="text-muted">Menos de R$ {perDay} por dia, pelas 24 horas de cada dia.</span>
              </p>
              <p className="max-w-[30rem] text-[1.0625rem] leading-[1.6]">{PLAN.unitNote}</p>
              <div className="flex flex-col gap-2 border-t border-line pt-6">
                <p className="flex flex-col gap-1">
                  <span className="display tabular text-3xl font-bold leading-none"><span className="text-[0.5em] font-bold align-top">R$</span>{brl(PLAN.setup)}</span>
                  <span className="display text-base font-semibold">implantação única, por unidade</span>
                </p>
                <p className="max-w-[30rem] text-[1.0625rem] leading-[1.6] text-muted">{PLAN.setupIncludes}</p>
                <p className="max-w-[30rem] text-[1.0625rem] leading-[1.6]"><strong className="display font-semibold">No primeiro mês: R$ {brl(PLAN.monthly + PLAN.setup)}</strong> por unidade (mensalidade e implantação). Depois, R$ {brl(PLAN.monthly)} por mês.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Quero conversar sobre a Naya")}`} className={`${btn} bg-accent text-on-accent hover:opacity-90`}>Quero conversar sobre a Naya</a>
              </div>
            </div>
            {/* O quadro: seis destaques (o que o dono compra), o resto agrupado, e os custos externos sempre visíveis em uma frase, com o detalhe num expansor. */}
            <div className="flex flex-col gap-5 rounded-2xl border border-line bg-ground/60 p-6 backdrop-blur sm:p-8">
              <h3 className="display text-2xl font-bold leading-tight">O que a Naya faz pelo seu negócio</h3>
              <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {PLAN.highlights.map((it) => (
                  <li key={it.t} className="flex flex-col gap-0.5 border-t border-line pt-3">
                    <span className="display font-semibold leading-snug">{it.t}</span>
                    <span className="text-[0.9375rem] leading-[1.55] text-muted">{it.d}</span>
                  </li>
                ))}
              </ul>
              <p className="border-t border-line pt-4 text-[0.9375rem] leading-[1.6] text-muted"><span className="display font-semibold text-ink">E ainda: </span>{PLAN.more.join(" · ")}.</p>
              <details className="border-t border-line pt-4 text-[0.9375rem] leading-[1.6] text-muted">
                <summary className="cursor-pointer list-none marker:hidden">{PLAN.apartSummary} <span className="display font-semibold text-ink underline-offset-4 hover:underline">Saiba mais</span></summary>
                <div className="mt-3 flex flex-col gap-2">
                  <h4 className="display font-semibold text-ink">{PLAN.apartTitle}</h4>
                  {PLAN.apart.map((t) => <p key={t}>{t}</p>)}
                </div>
              </details>
            </div>
          </div>
          {/* Duas faixas: os canais num lugar só e a equipe da Naya na implantação. */}
          <div className="grid max-w-6xl gap-6 sm:grid-cols-2">
            {PLAN.bands.map((b) => (
              <div key={b.t} className="flex flex-col gap-1.5 border-t border-line pt-4">
                <h3 className="display text-xl font-bold leading-tight">{b.t}</h3>
                <p className="max-w-[30rem] text-[1.0625rem] leading-[1.6] text-muted">{b.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Rodapé: privacidade (na lateral, como o resto da página) e os links do site. Não é um momento do dia (sem hora no relógio). */}
        <footer id="rodape" aria-labelledby="t-privacidade" className="relative z-10 flex flex-col gap-10 px-6 pb-16 pt-8 sm:px-12 lg:px-16 xl:px-24">
          <aside className="flex max-w-xl flex-col gap-4 border-t border-line pt-8">
            <h2 id="t-privacidade" className="display text-[1.4375rem] font-bold leading-tight">Privacidade e proteção de dados</h2>
            <p className="display text-[1.125rem] font-semibold leading-snug">Segurança e privacidade como parte da nossa tecnologia.</p>
            <p className="text-[1.0625rem] leading-[1.65]">
              A Naya.ia é desenvolvida com foco na proteção de dados pessoais e em práticas de segurança alinhadas aos princípios da Lei Geral de Proteção de Dados (LGPD).
            </p>
            <p className="text-[1.0625rem] leading-[1.65]">
              Nossa abordagem considera boas práticas internacionais de gestão da privacidade, tendo como referência a ISO/IEC 27701, padrão voltado à gestão de informações de privacidade.
            </p>
          </aside>
          <nav aria-label="Links do site" className="flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-[1.0625rem]">
            {FOOTER.map((l) => <Link key={l.href} href={l.href} className="underline-offset-4 hover:underline">{l.label}</Link>)}
          </nav>
          <p className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
            <span>© {new Date().getFullYear()} Naya.ia</span>
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline-offset-4 hover:text-ink hover:underline">{CONTACT_EMAIL}</a>
          </p>
        </footer>
      </main>
    </>
  );
}
