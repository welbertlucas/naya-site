# naya-site

Site institucional do Naya.ia — **www.naya.ia.br** (`naya.ia.br` redireciona para o www).
O sistema fica em outro projeto (`naya`), em **app.naya.ia.br**.

Push na `main` publica em produção na Vercel.

```bash
npm install
npm run dev
```

## Conteúdo e contato do piloto
- O texto e a lista de momentos do dia ficam em `src/content.ts` e `src/app/page.tsx`. **Só entra o que o produto faz hoje** (conferir em `docs/AUDITORIA_FUNCIONAL_NAYA.md` do repositório do sistema).
- O botão "Participar do piloto" só aparece se houver contato: defina `NEXT_PUBLIC_CONTACT_WHATSAPP` (só dígitos com DDI, ex.: `5527999999999`) ou `NEXT_PUBLIC_CONTACT_EMAIL` na Vercel. Sem valor, o site não inventa canal.
- Fontes: Bricolage Grotesque (títulos e relógio) e Newsreader (texto). Itálico da Newsreader não é usado: o build com Turbopack falha ao baixá-lo.
