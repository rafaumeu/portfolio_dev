import type { Locale } from "@/i18n";
import { formatNumber } from "@/lib/format";

/**
 * Métricas honestas — SPEC RF-02 (fonte única, definição, data).
 * Indicador sem fonte NUNCA é publicado.
 */
export const PRS_AUTHORED = 1363;
/** Definição: `viewer.pullRequests.totalCount` (GitHub GraphQL API), 2026-12-06. */
export const ORG_PIANO_PUBLIC_REPOS = 8;
/** Org Piano-Louvor-JA, repos públicos (org repos API), 2026-12-06. */
export const YEARS_EXPERIENCE = 3;
/** CV Mercor FullStack (06/2026): "Full-stack engineer (3+ years)". */
export const HIREME_SCRAPERS = 22;
/** CV Mercor FullStack: 22+ scrapers ATS, 500+ runs/dia, 99.2% de sucesso. */
export const APP_LANGUAGES = 12;
/** App PIANO: 12 idiomas suportados. */

export interface HeroStat {
	key: string;
	value: string;
}

/** Stats do hero com valores já formatados por locale (RF-02: Intl.NumberFormat). */
export function heroStats(locale: Locale): HeroStat[] {
	return [
		{ key: "prsAuthored", value: formatNumber(locale, PRS_AUTHORED) },
		{ key: "orgRepos", value: String(ORG_PIANO_PUBLIC_REPOS) },
		{ key: "experience", value: `${YEARS_EXPERIENCE}+` },
		{ key: "appLanguages", value: String(APP_LANGUAGES) },
	];
}
