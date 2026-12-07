import { describe, it, expect } from "vitest";
import {
	PRS_AUTHORED,
	ORG_PIANO_PUBLIC_REPOS,
	YEARS_EXPERIENCE,
	APP_LANGUAGES,
	HIREME_SCRAPERS,
	heroStats,
} from "@/lib/metrics";
import { formatNumber } from "@/lib/format";

describe("metrics (fonte única RF-02)", () => {
	it("PRS_AUTHORED = 1363 (GraphQL viewer.pullRequests.totalCount, 2026-12-06)", () => {
		expect(PRS_AUTHORED).toBe(1363);
	});

	it("ORG_PIANO_PUBLIC_REPOS = 8", () => {
		expect(ORG_PIANO_PUBLIC_REPOS).toBe(8);
	});

	it("YEARS_EXPERIENCE >= 3 (CV Mercor FullStack)", () => {
		expect(YEARS_EXPERIENCE).toBeGreaterThanOrEqual(3);
	});

	it("HIREME_SCRAPERS >= 22", () => {
		expect(HIREME_SCRAPERS).toBeGreaterThanOrEqual(22);
	});

	it("heroStats renderiza PRs com formatação por locale", () => {
		expect(heroStats("pt-BR").find((s) => s.key === "prsAuthored")?.value).toBe("1.363");
		expect(heroStats("en-US").find((s) => s.key === "prsAuthored")?.value).toBe("1,363");
		expect(heroStats("es-ES").find((s) => s.key === "prsAuthored")?.value).toBe("1.363");
	});

	it("não existe métrica '570' ou '580' (contadores divergentes removidos)", () => {
		const all = JSON.stringify(heroStats("pt-BR"));
		expect(all).not.toContain("570");
		expect(all).not.toContain("580");
		expect(formatNumber("en-US", PRS_AUTHORED)).toBe("1,363");
	});
});
