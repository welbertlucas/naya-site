// Uma conversa de exemplo como transcrição: a hora na margem, quem fala e o texto. Não é cartão: é o registro do atendimento, como a equipe o veria.
export type Line = { at: string; who: "cliente" | "naya" | "equipe"; text: string };

export function Transcript({ lines, caption }: { lines: Line[]; caption?: string }) {
  return (
    <figure className="max-w-xl">
      <ol className="flex flex-col gap-3.5 border-l-2 border-line pl-5">
        {lines.map((l, i) => (
          <li key={i} className="grid grid-cols-[3.25rem_1fr] gap-3">
            <time className="display tabular pt-1 text-xs text-muted">{l.at}</time>
            <p className={`display text-[1.0625rem] leading-snug ${l.who === "cliente" ? "font-medium text-muted" : "font-semibold text-ink"}`}>
              <span className="sr-only">{l.who === "cliente" ? "Cliente: " : l.who === "naya" ? "Naya: " : "Equipe: "}</span>
              {l.who === "naya" && <span aria-hidden className="mr-2 inline-block size-2 rounded-full bg-accent align-middle" />}
              {l.text}
            </p>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 pl-5 text-sm text-muted">{caption ?? "Conversa de exemplo."}</figcaption>
    </figure>
  );
}
