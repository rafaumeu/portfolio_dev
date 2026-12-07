# Changelog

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
