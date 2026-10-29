import Link from "next/link";
import type { ReactNode } from "react";
import { CONTACT_EMAIL } from "@/content";

// Página de texto do site (desenvolvedores, integrações, trabalhe conosco): o mesmo desenho da política de privacidade, com cabeçalho, blocos e rodapé de volta.
export type DocSection = { id?: string; title: string; body: ReactNode[] };

export function DocBlock({ s }: { s: DocSection }) {
  const id = s.id ?? s.title;
  return (
    <section id={s.id} aria-labelledby={`h-${id}`} className="flex flex-col gap-3">
      <h2 id={`h-${id}`} className="display text-xl font-semibold">{s.title}</h2>
      {s.body.map((p, i) => (typeof p === "string" ? <p key={i} className="max-w-[40rem] text-[1.125rem] leading-[1.65]">{p}</p> : <div key={i}>{p}</div>))}
    </section>
  );
}

export function DocPage({ title, lead, sections, children }: { title: string; lead: string; sections: DocSection[]; children?: ReactNode }) {
  return (
    <div data-tempo="dia" className="min-h-screen bg-ground text-ink">
      <main className="mx-auto flex max-w-3xl flex-col gap-12 px-6 py-12 sm:px-8 sm:py-20">
        <header className="flex flex-col gap-4">
          <Link href="/" className="display flex w-fit items-center gap-2 text-lg font-bold">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/naya-mark.png" alt="" width={28} height={28} className="h-7 w-auto" />
            Naya.ia
          </Link>
          <h1 className="display text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-[1.02]">{title}</h1>
          <p className="max-w-[40rem] text-[1.125rem] leading-[1.65] text-muted">{lead}</p>
        </header>
        <div className="flex flex-col gap-12">
          {sections.map((s) => <DocBlock key={s.title} s={s} />)}
          {children}
        </div>
        <footer className="flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-muted">
          <Link href="/" className="underline-offset-4 hover:text-ink hover:underline">Voltar ao site</Link>
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline-offset-4 hover:text-ink hover:underline">{CONTACT_EMAIL}</a>
        </footer>
      </main>
    </div>
  );
}

// Trecho de código nas páginas de texto.
export function Code({ children }: { children: string }) {
  return <pre className="max-w-[40rem] overflow-x-auto rounded-lg border border-line bg-ground p-4 text-sm leading-[1.6]"><code>{children}</code></pre>;
}
