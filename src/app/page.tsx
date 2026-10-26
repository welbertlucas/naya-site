import { DayClock } from "@/components/day-clock";
import { LiveTranscript } from "@/components/live-transcript";
import { type Line, Transcript } from "@/components/transcript";
import Link from "next/link";
import { APP, CONTACT_EMAIL, MOMENTS, SEGMENTS } from "@/content";

// Site da Naya (www.naya.ia.br): a página é um dia de 24 horas. Cada seção é um momento (relógio e cores mudam ao rolar). Só afirma o que o produto faz hoje.
const HERO: Line[] = [
  { at: "03:12", who: "cliente", text: "Oi, o plano mensal ainda está em promoção?" },
  { at: "03:12", who: "naya", text: "Oi! Está, sim. Posso te contar o que está incluso e como é a matrícula?" },
];
const AGENDA: Line[] = [
  { at: "10:58", who: "cliente", text: "Tem horário amanhã de manhã?" },
  { at: "10:58", who: "naya", text: "Tenho 9h, 10h30 e 11h. Qual fica melhor para você?" },
  { at: "10:59", who: "cliente", text: "10h30." },
  { at: "10:59", who: "naya", text: "Combinado: amanhã, 10h30. Eu te lembro um pouco antes." },
];
const GENTE: Line[] = [
  { at: "12:38", who: "cliente", text: "Posso começar a treinar com uma dor no joelho?" },
  { at: "12:38", who: "naya", text: "Essa pergunta é para a nossa equipe. Vou chamar alguém para falar com você agora." },
  { at: "12:41", who: "equipe", text: "Oi! Aqui é a Marina, da recepção. Me conta como está o joelho." },
];
const RETORNO: Line[] = [
  { at: "16:00", who: "naya", text: "Oi, Carla! Ontem você perguntou do plano mensal. Ficou alguma dúvida?" },
  { at: "16:07", who: "cliente", text: "Ficou, sim: tem fidelidade?" },
];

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
        <section id="madrugada" aria-labelledby="t-madrugada" className={`${section} pt-32 lg:pt-24`}>
          <h1 id="t-madrugada" className="display max-w-[16ch] text-[clamp(2.75rem,7.4vw,6rem)] font-extrabold leading-[0.96]">
            <span className="sr-only">{m.madrugada}. </span>O cliente pergunta às 3h12. A Naya responde.
          </h1>
          <p className={`${body} text-muted`}>
            A atendente de IA para clínicas, estéticas, academias, salões e pousadas. Ela responde no WhatsApp com o que você ensinou, agenda, lembra e volta a falar com quem sumiu.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={`${APP}/demo`} className={`${btn} bg-accent text-on-accent hover:opacity-90`}>Conversar com a Naya</a>
            <a href="#resumo" className={`${btn} border border-line hover:border-accent`}>Ver um dia inteiro</a>
          </div>
          <LiveTranscript lines={HERO} />
          <p className="max-w-[34rem] text-sm text-muted">
            Responde em português, inglês e espanhol, e entende áudio. Hoje atende pelo WhatsApp; o Instagram está em validação. Em piloto, sem cobrança.
          </p>
        </section>

        <section id="resumo" aria-labelledby="t-resumo" className={section}>
          <h2 id="t-resumo" className={h2}><span className="sr-only">{m.resumo}. </span>Você acorda e o dia já está resumido.</h2>
          <p className={body}>
            No horário que você escolher, por padrão às 8h, chega um e-mail com as conversas da noite, os agendamentos, os novos contatos e quem ainda espera uma resposta sua.
          </p>
          <p className={`${body} text-muted`}>Você abre o painel só para o que precisa de gente. O resto a Naya já tratou.</p>
        </section>

        <section id="conhecimento" aria-labelledby="t-conhecimento" className={section}>
          <h2 id="t-conhecimento" className={h2}><span className="sr-only">{m.conhecimento}. </span>Ela aprende o seu negócio. Você aprova o que ela sabe.</h2>
          <p className={body}>
            Você responde a perguntas sobre planos, regras, horários e jeito de falar. A Naya organiza o que você escreveu, e nada entra no que ela sabe sem a sua revisão. Começamos pelas academias, com um roteiro de perguntas feito para elas.
          </p>
          <p className={body}>
            Horários, modalidades e serviços ficam em quadros que você atualiza em um minuto. Mudou a aula de dia? Edite o quadro, e a Naya passa a responder o horário novo.
          </p>
        </section>

        <section id="agenda" aria-labelledby="t-agenda" className={section}>
          <h2 id="t-agenda" className={h2}><span className="sr-only">{m.agenda}. </span>Mostra o horário livre, confirma e lembra.</h2>
          <p className={body}>Quem quer marcar escolhe o horário na própria conversa. Antes do atendimento, a Naya manda o lembrete.</p>
          <Transcript lines={AGENDA} />
        </section>

        <section id="gente" aria-labelledby="t-gente" className={section}>
          <h2 id="t-gente" className={h2}><span className="sr-only">{m.gente}. </span>Quando o assunto é de gente, ela chama gente.</h2>
          <Transcript lines={GENTE} />
          <ul className={`${body} flex flex-col gap-3`}>
            <li>Se perguntarem, ela diz que é uma IA.</li>
            <li>Quando não sabe, diz que vai confirmar com a equipe. Não inventa.</li>
            <li>Não promete o que é da equipe: desconto, cobrança, orientação de saúde.</li>
            <li>Só o dono decide quem ajuda a preencher e a aprovar o que ela sabe.</li>
          </ul>
        </section>

        <section id="retorno" aria-labelledby="t-retorno" className={section}>
          <h2 id="t-retorno" className={h2}><span className="sr-only">{m.retorno}. </span>Pediu preço e sumiu? Ela volta para a conversa.</h2>
          <p className={body}>A Naya retoma o contato com quem perguntou e não agendou, com quem faltou e com quem deixou a conversa parada.</p>
          <Transcript lines={RETORNO} />
        </section>

        <section id="satisfacao" aria-labelledby="t-satisfacao" className={section}>
          <h2 id="t-satisfacao" className={h2}><span className="sr-only">{m.satisfacao}. </span>Depois do atendimento, pergunta como foi.</h2>
          <p className={body}>A pesquisa de satisfação sai sozinha depois do atendimento, e as notas chegam ao painel para você acompanhar.</p>
        </section>

        <section id="segmentos" aria-labelledby="t-segmentos" className={section}>
          <h2 id="t-segmentos" className={h2}><span className="sr-only">{m.segmentos}. </span>Feita para negócios que vivem de atendimento.</h2>
          <dl className="flex max-w-xl flex-col divide-y divide-line border-y border-line">
            {SEGMENTS.map((s) => (
              <div key={s.name} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="display text-lg font-semibold">{s.name}</dt>
                <dd className="text-[1.0625rem] leading-relaxed text-muted">{s.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="fim" aria-labelledby="t-fim" className={`${section} min-h-[90vh]`}>
          <h2 id="t-fim" className="display max-w-[14ch] text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[0.98]"><span className="sr-only">{m.fim}. </span>Amanhã, às 3h12, ela está lá de novo.</h2>
          <p className={body}>Converse com a Naya agora e veja como ela responde. Estamos abrindo o piloto para poucos negócios, sem cobrança durante essa fase.</p>
          <div className="flex flex-wrap gap-3">
            <a href={`${APP}/demo`} className={`${btn} bg-accent text-on-accent hover:opacity-90`}>Conversar com a Naya</a>
          </div>
          <aside aria-labelledby="t-privacidade" className="mt-16 flex max-w-xl flex-col gap-4 border-t border-line pt-8">
            <h3 id="t-privacidade" className="display text-2xl font-bold leading-tight">Privacidade e proteção de dados</h3>
            <p className="display text-lg font-semibold leading-snug">Segurança e privacidade como parte da nossa tecnologia.</p>
            <p className="text-[1.0625rem] leading-[1.65]">
              A Naya.ia é desenvolvida com foco na proteção de dados pessoais e em práticas de segurança alinhadas aos princípios da Lei Geral de Proteção de Dados (LGPD).
            </p>
            <p className="text-[1.0625rem] leading-[1.65]">
              Nossa abordagem considera boas práticas internacionais de gestão da privacidade, tendo como referência a ISO/IEC 27701, padrão voltado à gestão de informações de privacidade.
            </p>
            <p className="text-[1.0625rem] leading-[1.65]">Compromisso com a transparência, a segurança e a evolução contínua dos nossos controles.</p>
            <Link href="/privacidade" className="display w-fit font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:opacity-80">
              Conheça nossas práticas de privacidade e segurança
            </Link>
          </aside>
          <footer className="mt-16 flex max-w-xl flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-muted">
            <span>© {new Date().getFullYear()} Naya.ia</span>
            <Link href="/privacidade" className="underline-offset-4 hover:text-ink hover:underline">Privacidade</Link>
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline-offset-4 hover:text-ink hover:underline">{CONTACT_EMAIL}</a>
            <a href={`${APP}/login`} className="underline-offset-4 hover:text-ink hover:underline">Entrar</a>
          </footer>
        </section>
      </main>
    </>
  );
}
