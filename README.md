# Pedro Julien — Portfolio

Portfólio de Pedro Julien, design leader e diretor criativo. O site está na versão 26.2 e publicado em [pducry.github.io/pj-portfolio2](https://pducry.github.io/pj-portfolio2/).

A rota inicial redireciona para Works. O site está disponível em inglês e português, com temas claro e escuro. Um password gate cobre o site, e os cases de Mercado Pago usam um gate separado.

## Páginas

- `/works` — índice de projetos, experiência e contato
- `/playground` — galeria de imagens
- `/contact` — sobre e contato
- `/mercado-pago` — cases de Mercado Pago: New UI Kit, Art Direction, UxEvolve e MPCraft
- Cases: Mude, Caju, Estapar, My Phone, Artas, Descomplica

## Stack

- Next.js 16 com export estático
- React 19
- Tailwind CSS 4
- Framer Motion

## Desenvolvimento local

```bash
npm ci
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

```bash
npm run build
```

O build de produção gera o site estático em `out/`. Em produção, rotas e arquivos usam o base path `/pj-portfolio2`.

## Deploy

Cada push em `main` executa [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) e publica o site no GitHub Pages.

## Atualizações recentes

- 29 dez 2026 — Novos módulos Conta Negócio e “Você tem tudo para ganhar com Mercado Pago” no case New UI Kit. [#88](https://github.com/pducry/pj-portfolio2/pull/88)
- 29 dez 2026 — No mobile, textos, imagens e vídeos dos projetos usam a largura total, com o padding de 40px do site. [#89](https://github.com/pducry/pj-portfolio2/pull/89)
- 27 dez 2026 — Restauração das pills do Artas, do layout do índice de Mercado Pago, do inset do link Works e dos metadados, e do vídeo de Works. [#83](https://github.com/pducry/pj-portfolio2/pull/83), [#84](https://github.com/pducry/pj-portfolio2/pull/84), [#85](https://github.com/pducry/pj-portfolio2/pull/85), [#86](https://github.com/pducry/pj-portfolio2/pull/86)
- 27 dez 2026 — Mídia de Works e dos cases reduzida em 35% no desktop. [#82](https://github.com/pducry/pj-portfolio2/pull/82)
- 26 dez 2026 — Mockup do monitor Tag Zul+ como última imagem do case Estapar. [#81](https://github.com/pducry/pj-portfolio2/pull/81)

O histórico completo está em [CHANGELOG.md](CHANGELOG.md).
