"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { LEAD_FAILED, LEAD_MAX, type LeadErrors, UNITS, validateLead } from "@/lib/lead-rules";

// Formulário de interesse comercial: abre numa janela (dialog nativo) a partir do botão "Quero conhecer a Naya".
// O botão aparece mais de uma vez na página, por isso os ids saem do useId.
// Valida no navegador com as mesmas regras do servidor, manda para /api/interesse e só mostra "recebido" quando o servidor confirma.
type State = { kind: "editando" } | { kind: "enviando" } | { kind: "recebido"; message: string } | { kind: "erro"; message: string };

const field = "w-full rounded-lg border border-line bg-ground px-3 py-2.5 text-[1.0625rem] text-ink placeholder:text-muted/70";
const label = "display flex flex-col gap-1 text-sm font-semibold";

export function LeadForm({ buttonClass }: { buttonClass: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [state, setState] = useState<State>({ kind: "editando" });
  const [errors, setErrors] = useState<LeadErrors>({});

  const close = () => { dialog.current?.close(); };
  const open = () => { setState({ kind: "editando" }); setErrors({}); dialog.current?.showModal(); };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const v = validateLead(data);
    if (!v.ok) { setErrors(v.errors); return; }
    setErrors({});
    setState({ kind: "enviando" });
    try {
      const res = await fetch("/api/interesse", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, consent: data.consent === "on" }) });
      const out = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: LeadErrors };
      if (res.ok && out.ok && out.message) { setState({ kind: "recebido", message: out.message }); form.reset(); return; }
      if (out.errors) setErrors(out.errors);
      setState({ kind: "erro", message: out.message ?? LEAD_FAILED });
    } catch { setState({ kind: "erro", message: LEAD_FAILED }); }
  }

  return (
    <>
      <button type="button" onClick={open} className={buttonClass}>Quero conhecer a Naya</button>
      <dialog ref={dialog} aria-labelledby={`${id}-titulo`} className="m-auto w-[min(92vw,30rem)] rounded-2xl border border-line bg-ground p-0 text-ink shadow-xl backdrop:bg-black/50" data-tempo="dia">
        <div className="flex flex-col gap-5 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h3 id={`${id}-titulo`} className="display text-2xl font-bold leading-tight">Quero conhecer a Naya</h3>
            <button type="button" onClick={close} aria-label="Fechar" className="display -mr-2 -mt-1 rounded-lg px-2 py-1 text-xl leading-none text-muted hover:text-ink">×</button>
          </div>
          {state.kind === "recebido" ? (
            <div className="flex flex-col gap-4">
              <p className="text-[1.0625rem] leading-[1.6]">{state.message}</p>
              <button type="button" onClick={close} className={buttonClass}>Fechar</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="flex flex-col gap-4">
              <p className="text-[0.9375rem] leading-[1.55] text-muted">Quatro perguntas. A gente te chama no WhatsApp para apresentar a Naya.</p>
              <label className={label}>Nome completo
                <input name="name" required maxLength={LEAD_MAX.name} autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id}-name` : undefined} />
                {errors.name && <span id={`${id}-name`} className="font-normal text-[#a4262c]">{errors.name}</span>}
              </label>
              <label className={label}>Nome da academia ou estúdio
                <input name="company" required maxLength={LEAD_MAX.company} autoComplete="organization" className={field} aria-invalid={!!errors.company} aria-describedby={errors.company ? `${id}-company` : undefined} />
                {errors.company && <span id={`${id}-company`} className="font-normal text-[#a4262c]">{errors.company}</span>}
              </label>
              <label className={label}>WhatsApp com DDD
                <input name="whatsapp" required inputMode="tel" maxLength={LEAD_MAX.whatsapp} autoComplete="tel-national" placeholder="(61) 99999-9999" className={field} aria-invalid={!!errors.whatsapp} aria-describedby={errors.whatsapp ? `${id}-whatsapp` : undefined} />
                {errors.whatsapp && <span id={`${id}-whatsapp`} className="font-normal text-[#a4262c]">{errors.whatsapp}</span>}
              </label>
              <fieldset className="flex flex-col gap-2">
                <legend className="display mb-1 text-sm font-semibold">Quantidade de unidades</legend>
                <div className="grid grid-cols-2 gap-2">
                  {UNITS.map((u) => (
                    <label key={u} className="flex cursor-pointer items-center gap-2 rounded-lg border border-line px-3 py-2 text-[0.9375rem] has-checked:border-accent has-checked:bg-accent/10">
                      <input type="radio" name="units" value={u} required className="accent-accent" />{u}
                    </label>
                  ))}
                </div>
                {errors.units && <span className="text-sm text-[#a4262c]">{errors.units}</span>}
              </fieldset>
              {/* Campo-armadilha para robôs: fica fora da tela e do leitor de tela; pessoa não preenche. */}
              <div aria-hidden className="absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden"><input name="site" tabIndex={-1} autoComplete="off" /></div>
              <label className="flex items-start gap-2 text-[0.9375rem] leading-[1.5]">
                <input type="checkbox" name="consent" required className="mt-1 accent-accent" />
                <span>Autorizo a Naya.ia a entrar em contato comigo pelo WhatsApp sobre este pedido. Li a <Link href="/privacidade" target="_blank" className="underline underline-offset-4">política de privacidade</Link>.</span>
              </label>
              {errors.consent && <span className="-mt-2 text-sm text-[#a4262c]">{errors.consent}</span>}
              {state.kind === "erro" && <p role="alert" className="rounded-lg border border-[#a4262c]/40 bg-[#a4262c]/10 px-3 py-2 text-[0.9375rem] leading-[1.5]">{state.message}</p>}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button type="submit" disabled={state.kind === "enviando"} className={`${buttonClass} disabled:opacity-60`}>{state.kind === "enviando" ? "Enviando…" : "Enviar"}</button>
                <button type="button" onClick={close} className="display text-sm font-semibold text-muted underline-offset-4 hover:underline">Cancelar</button>
              </div>
              <p className="text-xs leading-[1.5] text-muted">Usamos esses dados só para falar com você sobre a Naya. Para apagar, escreva para dev@naya.ia.br.</p>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
