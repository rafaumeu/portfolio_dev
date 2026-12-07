import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { PROJECTS } from "@/components/Projects";
import { CONTRIBUTIONS } from "@/components/OpenSource";

const PUBLIC_GITHUB_OK = [
	"https://github.com/Piano-Louvor-JA/app",
	"https://github.com/Piano-Louvor-JA/web",
	"https://github.com/Piano-Louvor-JA/api",
	"https://github.com/Piano-Louvor-JA/site",
	"https://github.com/rafaumeu/forum",
	"https://github.com/rafaumeu/ignitecall-app",
];

// Repos verificados como PRIVADOS/inacessíveis (auditoria 2026-12-06) — NUNCA linkar.
const FORBIDDEN_PREFIXES = [
	"github.com/rafaumeu/estacio-prep",
	"github.com/kidev-tec/", // AGENVA — privado
];

const LOCALES = ["pt-BR", "en-US", "es-ES"];
const localesDir = path.resolve(__dirname, "../../i18n/locales");
const readLocale = (l: string) =>
	JSON.parse(fs.readFileSync(path.join(localesDir, `${l}.json`), "utf8"));

describe("Projects: lista RF-03 (links e privacidade)", () => {
	it("contém os 4 projetos em destaque do SPEC", () => {
		const keys = PROJECTS.map((p) => p.key);
		for (const required of ["pianoLouvorja", "hiremeAgent", "agenva", "forum"]) {
			expect(keys).toContain(required);
		}
	});

	it("mantém Tesouros, EstacioPrep e IgniteCall como secundários", () => {
		const keys = PROJECTS.map((p) => p.key);
		expect(keys).toContain("tesourosPortal");
		expect(keys).toContain("estacioPrep");
		expect(keys).toContain("ignitecall");
	});

	it("remove projetos de curso genéricos (pizzaShop, hairday, inOrbit)", () => {
		const keys = PROJECTS.map((p) => p.key);
		expect(keys).not.toContain("pizzaShop");
		expect(keys).not.toContain("hairday");
		expect(keys).not.toContain("inOrbit");
	});

	it("cada projeto tem demo OU github definido (exceto case study AGENVA, SPEC RF-03)", () => {
		for (const p of PROJECTS.filter((p) => p.key !== "agenva")) {
			expect(p.demo || p.github, `projeto ${p.key} sem link`).toBeTruthy();
		}
	});

	it("agenva: case study sem link (repo privado nunca linkado)", () => {
		const agenva = PROJECTS.find((p) => p.key === "agenva");
		expect(agenva).toBeDefined();
		expect(agenva?.demo).toBeUndefined();
		expect(agenva?.github).toBeUndefined();
	});

	it("nenhum link aponta para repo privado/404 conhecido", () => {
		for (const p of PROJECTS) {
			for (const url of [p.github, p.demo]) {
				if (!url) continue;
				for (const forbidden of FORBIDDEN_PREFIXES) {
					expect(url, `${p.key} linka repo proibido: ${url}`).not.toContain(forbidden);
				}
			}
		}
	});

	it("links github públicos são exatamente os verificados (auditoria curl 200)", () => {
		for (const p of PROJECTS) {
			if (!p.github) continue;
			expect(PUBLIC_GITHUB_OK, `github não verificado: ${p.github} (${p.key})`).toContain(p.github);
		}
	});

	it("Tesouros e Estacio SEM link 'Código' (repo privado) — só demo", () => {
		const tesouros = PROJECTS.find((p) => p.key === "tesourosPortal");
		const estacio = PROJECTS.find((p) => p.key === "estacioPrep");
		expect(tesouros?.github).toBeUndefined();
		expect(estacio?.github).toBeUndefined();
		expect(tesouros?.demo).toBeTruthy();
		expect(estacio?.demo).toBeTruthy();
	});

	it("sem menção a Hermes Agent em nenhum locale ou componente (F3, RF-10)", () => {
		const files = LOCALES.map((l) =>
			fs.readFileSync(path.join(localesDir, `${l}.json`), "utf8"),
		);
		const projectsTs = fs.readFileSync(path.resolve(__dirname, "../Projects.tsx"), "utf8");
		// Regex cobre "Hermes Agent" (com espaço) e "hermesAgent" — F3.
		for (const content of [...files, projectsTs]) {
			expect(content).not.toMatch(/hermes\s*agent/i);
		}
	});
});

describe("Portfolio: honestidade e consistência (F2/F4/F5)", () => {
	it("F2: PianoShowcase usa o nome do produto por idioma (sem nome fixo)", () => {
		const showcase = fs.readFileSync(
			path.resolve(__dirname, "../PianoShowcase.tsx"),
			"utf8",
		);
		expect(showcase).not.toMatch(/PIANO\s+LouvorJA/);
		expect(showcase).toContain("projects.items.pianoLouvorja.name");
		expect(readLocale("pt-BR").projects.items.pianoLouvorja.name).toBe("Piano Louvor JA");
		expect(readLocale("en-US").projects.items.pianoLouvorja.name).toBe("AY Worship Piano");
		expect(readLocale("es-ES").projects.items.pianoLouvorja.name).toBe("Piano Loor JA");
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
});
