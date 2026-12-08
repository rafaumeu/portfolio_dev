# Changelog

## 2.1.0 — Visual redesign RDZ (feat/portfolio-figma)

Reimplementação visual fiel ao Figma RDZ (SPEC-FIDELIDADE-VISUAL v1.0.0): tokens RDZ exatos, hero/trajetória/works 2×2, rotas /sobre e /open-source, header/tema/página em conformidade AA.

### Added
- Tokens RDZ 34/34 exatos do Figma (`tokens.css`) com camada de compat para nomes antigos.
- Rotas dedicadas `/sobre` e `/open-source` (home enxuta conforme SPEC §3).
- Gates de teste adaptados a tokens RDZ e novas rotas.

### Changed
- Header/hero/trajetória/works/footer reescritos em RDZ; Geist self-hosted.
- Home com 5 seções SPEC (export estático correto).

### Fixed (review independente t_ec130fc6)
- FIND-01: badges de tipo PR (`.oss-type-fix/feat/docs`) hardcoded Tailwind (1.11–1.48:1) → tokens RDZ de estado (`--rdz-state-error/success/info`) com fundo `color-mix` 12% — WCAG AA 4.70–9.19:1 nos dois temas.
- Badge de contagem open source: violeta hardcoded → `--rdz-brand-secondary` (mesma regra de tokens).
- `.oss-card-meta`: `opacity 0.6` → `var(--rdz-text-secondary)` (7 violações AA pré-existentes no tema light).

### Fixed (CodeRabbit, pré-push)
- Preview de projeto (painel dark fixo): textos agora em constantes dark `--rdz-text-preview-secondary`/`--rdz-brand-preview` — 8 violações AA no tema light (3.89/2.54:1 → 11.91/10.19:1).
- Nav: âncoras `#home/#projects/#competencias` → `/#…` + fallback de navegação no Contato (antes no-op em /sobre e /open-source).
- Token morto `--project-shadow` removido (conflito de cascata light/dark, zero consumidores).

### Qualidade (evidência)
Review independente: visual diff 90.73% (≥85%), a11y AA 0 violações (home/sobre/blog/open-source pós-fix), tokens 34/34, 5/5 commits assinados, build 15 rotas, vitest 42/42, e2e 9/9.

> Limitação conhecida: dev server (`next dev`) com `output:'export'` pré-renderiza componentes de outras rotas na home (FIND-02, não afeta produção).

## 2.0.0 — Portfolio 2.0 (feat/portfolio-2.0)

Redesign completo com honestidade profissional verificável, i18n PT/EN/ES e performance de primeiro paint.

### Added
- Design system com tokens únicos (`src/styles/tokens.css`) — cor/espaço/raio/motion em uma única fonte de verdade (dark + light).
- i18n completo pt-BR / en-US / es-ES com metadados SEO + JSON-LD + hreflang por idioma.
- Seções: Hero com stats de fonte única (`PRS_AUTHORED=1363`, GraphQL), PianoShowcase (produto em produção), OpenSource (PRs verificados via GitHub API), Certificações, About, Contato com consentimento LGPD.
- Testes: 44 unit (Vitest) + 7 E2E (Playwright, 3 idiomas) + testes de tokens/i18n/privacidade.

### Changed
- MotionWrapper em CSS puro (`prefers-reduced-motion` respeitado) — LCP mobile 4.2s → 1.7s.
- Métricas divergentes (565+/340+) substituídas pela métrica única SPEC RF-02.
- Terminologia do produto por idioma: Piano Louvor JA / AY Worship Piano / Piano Loor JA.

### Fixed (review independente)
- F1 tokens duplicados globals.css ↔ tokens.css consolidados.
- F2 PianoShowcase com nome fixo → chaves i18n por idioma.
- F3 claim "Hermes Agent contributor" removida (SPEC RF-10).
- F4 bio com métricas antigas → `{{prsAuthored}}` com Intl por locale.
- F5 lista CONTRIBUTIONS completa: 7 PRs verificados (Mattermost 2, Vercel 2, Dokploy 2, Redux 1).
- F6 `toggleTheme` em `useCallback` (lint 0 warnings).

### Qualidade (evidência)
build 13/13 páginas · tsc 0 erros · lint 0 warnings · vitest 44/44 · playwright 7/7 · Lighthouse desktop perf 100 / mobile a11y·SEO·BP 100, perf 93 (limitação: throttling devtools em VM carregada).

> Manutenção: ver `docs/MAINTENANCE.md`.
