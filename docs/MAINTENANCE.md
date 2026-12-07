# Manutenção — Portfolio 2.0

Herança do SPEC (`Personal-Vault-backup/01-Public/01-Projects/portfolio-2.0/SPEC.md`, congelado v1.0.0).

## Atualizar stats do GitHub
```bash
python3 scripts/fetch-github-stats.py    # regenera src/data/github-stats.json
```
`bigTechMerged` deve sempre bater com o nº de entradas de `CONTRIBUTIONS` em `src/components/OpenSource.tsx` (teste vigia). PR novo verificado → adicione a entrada na lista.

## Métricas
Fonte única em `src/lib/metrics.ts` (ex.: `PRS_AUTHORED`). Nunca hardcode número em locale — interpole (`{{prsAuthored}}` + `formatNumber`).

## i18n
3 locales em `src/i18n/locales/`. Chaves devem ser idênticas nos 3 arquivos (teste vigia). Nome do produto: PT "Piano Louvor JA", EN "AY Worship Piano", ES "Piano Loor JA".

## Design tokens
TODA cor/espaço/raio/motion em `src/styles/tokens.css`. `globals.css` só importa. Component CSS consome apenas tokens (teste vigia duplicatas).

## Gates antes de qualquer merge
```bash
npm run build && npx tsc --noEmit && npm run lint && npx vitest run && npx playwright test
```
Commits sempre `-S`.

## Regras de conteúdo (SPEC RF-02/RF-10)
- Uma métrica, uma fonte, citada.
- Rafael NÃO é autor do Hermes Agent — nenhuma menção a contribuição/autoria dele.
- Sem links para repos privados (AGENVA, Tesouros, Estacio).
