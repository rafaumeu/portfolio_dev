import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { WORKS } from "@/data/works";
import { CONTRIBUTIONS } from "@/components/OpenSource";

// Repos verificados como PRIVADOS/inacessíveis (auditoria 2026-12-06) — NUNCA linkar.
const FORBIDDEN_PREFIXES = [
	"github.com/rafaumeu/estacio-prep",
	"github.com/kidev-tec/", // AGENVA — privado
	"github.com/rafaumeu/career-context", // não existe (404 verificado)
];

const LOCALES = ["pt-BR", "en-US", "es-ES"];
const localesDir = path.resolve(__dirname, "../../i18n/locales");
const readLocale = (l: string) =>
	JSON.parse(fs.readFileSync(path.join(localesDir, `${l}.json`), "utf8"));

describe("Trabalhos Selecionados (SPEC §3/§5): 4 projetos, links e privacidade", () => {
	it("grade 2×2 exata: piano, agenva, hireme, careerContext", () => {
		expect(WORKS.map((w) => w.key)).toEqual([
			"piano",
			"agenva",
			"hireme",
			"careerContext",
		]);
	});

	it("produtos públicos linkam demo verificável; case studies usam mailto (nunca repo privado)", () => {
		expect(WORKS.find((w) => w.key === "piano")?.href).toBe("https://pianolouvorja.com.br/");
		expect(WORKS.find((w) => w.key === "hireme")?.href).toBe(
			"https://hireme-agent.vercel.app/",
		);
		for (const w of WORKS.filter((w) => w.key === "agenva" || w.key === "careerContext")) {
			expect(w.href.startsWith("mailto:rafael.zendron22@gmail.com")).toBe(true);
		}
	});

	it("nenhum link aponta para repo privado/404 conhecido", () => {
		for (const w of WORKS) {
			for (const forbidden of FORBIDDEN_PREFIXES) {
				expect(w.href, `${w.key} linka repo proibido: ${w.href}`).not.toContain(forbidden);
			}
		}
	});

	it("labels exatos do Figma em pt-BR (kickers, stacks, títulos)", () => {
		const pt = readLocale("pt-BR").works.items;
		expect(pt.piano.kicker).toBe("01 / PRODUTO OPEN SOURCE");
		expect(pt.piano.stack).toBe("Web · iOS · Android · Desktop");
		expect(pt.agenva.title).toBe("AGENVA / MySchedule");
		expect(pt.hireme.kicker).toBe("03 / AUTOMAÇÃO");
		expect(pt.careerContext.title).toBe("Career Context MCP");
	});

	it("sem menção a Hermes Agent em nenhum locale ou componente (F3, RF-10)", () => {
		const files = LOCALES.map((l) =>
			fs.readFileSync(path.join(localesDir, `${l}.json`), "utf8"),
		);
		const homeFiles = fs
			.readdirSync(path.resolve(__dirname, ".."))
			.filter((f) => f.endsWith(".tsx"))
			.map((f) =>
				fs.readFileSync(path.resolve(__dirname, "..", f), "utf8"),
			);
		for (const content of [...files, ...homeFiles]) {
			expect(content).not.toMatch(/hermes\s*agent/i);
		}
	});
});

describe("Portfolio: honestidade e consistência (F2/F4/F5)", () => {
	it("F2: painel usa o nome do produto por idioma (sem nome fixo)", () => {
		const pt = readLocale("pt-BR").works.items.piano;
		const en = readLocale("en-US").works.items.piano;
		const es = readLocale("es-ES").works.items.piano;
		expect(pt.panel).toBe("Piano Louvor JA");
		expect(en.panel).toBe("AY Worship Piano");
		expect(es.panel).toBe("Piano Loor JA");
	});

	it("F4: bio usa {{prsAuthored}} e não tem métricas divergentes antigas", () => {
		for (const l of LOCALES) {
			const bio = readLocale(l).about.bio as string;
			expect(bio, `${l} bio deve interpolar {{prsAuthored}}`).toContain("{{prsAuthored}}");
			expect(bio, `${l} bio ainda cita 565`).not.toMatch(/565\+/);
			expect(bio, `${l} bio ainda cita 340`).not.toMatch(/340\+/);
		}
	});

	it("F5: número exibido (bigTechMerged) = nº de entradas verificadas da lista", () => {
		const snapshot = JSON.parse(
			fs.readFileSync(path.resolve(__dirname, "../../data/github-stats.json"), "utf8"),
		);
		expect(snapshot.bigTechMerged).toBe(CONTRIBUTIONS.length);
	});

	it("stats 1.363/PRs seguem fora da home (honestidade em /open-source)", () => {
		const page = fs.readFileSync(
			path.resolve(__dirname, "../../app/page.tsx"),
			"utf8",
		);
		expect(page).not.toContain("OpenSource");
		expect(page).not.toContain("heroStats");
		const oss = fs.readFileSync(
			path.resolve(__dirname, "../../app/open-source/page.tsx"),
			"utf8",
		);
		expect(oss).toContain("OpenSource");
	});
});
