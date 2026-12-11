# GuaruToxi

Site da GuaruToxi, clínica de exame toxicológico em Cumbica, Guarulhos (SP): serviços, substâncias analisadas, calculadora de preços, dúvidas frequentes, contato, privacidade e termos.

Site: https://toxicologico.vercel.app

## Stack

- Next.js 16 (App Router, páginas estáticas) e React 19
- Tailwind CSS 4
- Vercel Web Analytics (sem cookies)
- Testes com `node:test` (sem dependências extras)

## Rodando localmente

```bash
npm install
npm run dev
npm run verify   # typecheck, lint, testes e build
```

Os dados reais da clínica (endereço, telefone, e-mail, dúvidas) ficam em `lib/site.ts`; os preços, em `lib/pricing.ts`.
