# naya-site

Site institucional do Naya.ia — **www.naya.ia.br** (`naya.ia.br` redireciona para o www).
O sistema fica em outro projeto (`naya`), em **app.naya.ia.br**.

Push na `main` publica em produção na Vercel.

```bash
npm install
npm run dev
```

## Conteúdo e contato
- O texto e a lista de momentos do dia ficam em `src/content.ts` e `src/app/page.tsx`. **Só entra o que o produto faz hoje** (conferir em `docs/AUDITORIA_FUNCIONAL_NAYA.md` do repositório do sistema).
- Contato do site e de privacidade: **dev@naya.ia.br** (o site não fala de piloto nem de preço: isso fica na proposta comercial, por decisão do dono) (`src/content.ts`). Telefone e WhatsApp ficam de fora, por decisão do dono.
- `/privacidade` é do próprio site e **repete a política do sistema** (a Meta exige a do sistema para WhatsApp e Instagram, inclusive a âncora `#exclusao`). Se uma mudar, a outra muda junto: a fonte é `src/app/privacidade/page.tsx` do repositório do sistema.
- A imagem de compartilhamento é a própria logo (`src/app/opengraph-image.tsx`, gerada no build).
- Fontes: Bricolage Grotesque (títulos e relógio) e Newsreader (texto). Itálico da Newsreader não é usado: o build com Turbopack falha ao baixá-lo.
