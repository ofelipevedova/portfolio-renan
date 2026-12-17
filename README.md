# Portfólio Renan Vedova

Portfólio em Next.js 16 com home, experiências, cases e contato. A home usa o HTML em `Inspiracoes/home-portfolio-preview.html` como base visual e acrescenta seções React em `src/app/page.tsx`.

## Desenvolvimento

```bash
pnpm install
pnpm dev
```

Abra `http://localhost:3000`.

## Validação

```bash
pnpm lint
pnpm build
```

O build gera um site estático em `out/`. Os cases ficam em `src/components/case-pages/` e `src/data/case-pages/`. O tema escuro dos cases está em `src/app/globals.css`.

## Publicação

O GitHub Actions em `.github/workflows/deploy.yml` publica `out/` no GitHub Pages a cada push na branch `main`. O domínio configurado é `www.renanvedova.work` e `NEXT_PUBLIC_BASE_PATH` fica vazio. O arquivo `public/.nojekyll` permite servir os arquivos de `_next`.
