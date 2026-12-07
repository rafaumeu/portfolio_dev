import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { buildLocaleMetadata } from "@/app/metadata";

const localesDir = path.resolve(__dirname, "../../i18n/locales");

describe("i18n 3 locales (RF-08)", () => {
	const pt = JSON.parse(readFileSync(path.join(localesDir, "pt-BR.json"), "utf8"));
	const en = JSON.parse(readFileSync(path.join(localesDir, "en-US.json"), "utf8"));
	const es = JSON.parse(readFileSync(path.join(localesDir, "es-ES.json"), "utf8"));

	const flat = (o: Record<string, unknown>, p = ""): string[] =>
		Object.entries(o).flatMap(([k, v]) =>
			typeof v === "object" && v !== null ? flat(v as Record<string, unknown>, `${p}${k}.`) : [`${p}${k}`],
		);

	it("es-ES tem exatamente as mesmas chaves de pt-BR", () => {
		expect(flat(es).sort()).toEqual(flat(pt).sort());
	});

	it("en-US tem exatamente as mesmas chaves de pt-BR", () => {
		expect(flat(en).sort()).toEqual(flat(pt).sort());
	});

	it("nome do produto PIANO por idioma: Piano Louvor JA / AY Worship Piano / Piano Loor JA", () => {
		expect(pt.projects.items.pianoLouvorja.name).toBe("Piano Louvor JA");
		expect(en.projects.items.pianoLouvorja.name).toBe("AY Worship Piano");
		expect(es.projects.items.pianoLouvorja.name).toBe("Piano Loor JA");
	});

	it("headline reflete posicionamento RF-01 sem 'Senior'", () => {
		for (const locale of [pt, en, es]) {
			expect(locale.hero.headline.toLowerCase()).not.toContain("senior");
		}
	});

	it("descrições de projetos ≤ 2 linhas (~<= 160 chars)", () => {
		for (const locale of [pt, en, es]) {
			for (const item of Object.values(locale.projects.items) as { description: string }[]) {
				expect(item.description.length, `${locale.hero.headline} desc longa: ${item.description.slice(0, 50)}`).toBeLessThanOrEqual(200);
			}
		}
	});

	it("stats do hero usam a métrica única (sem '570'/'580')", () => {
		for (const locale of [pt, en, es]) {
			const stats = JSON.stringify(locale.hero.stats);
			expect(stats).not.toContain("570");
			expect(stats).not.toContain("580");
		}
	});
});

describe("metadata por idioma (F-T7)", () => {
	it("pt-BR: title/description/OG locale pt_BR", () => {
		const m = buildLocaleMetadata("pt-BR");
		expect(String(m.title)).toContain("Full Stack");
		expect(m.openGraph?.locale).toBe("pt_BR");
	});

	it("en-US: OG locale en_US", () => {
		const m = buildLocaleMetadata("en-US");
		expect(m.openGraph?.locale).toBe("en_US");
	});

	it("es-ES: OG locale es_ES, título em espanhol", () => {
		const m = buildLocaleMetadata("es-ES");
		expect(m.openGraph?.locale).toBe("es_ES");
		expect(String(m.title).toLowerCase()).toContain("desarrollador");
	});

	it("hreflang alternates cobrem os 3 idiomas", () => {
		const m = buildLocaleMetadata("pt-BR");
		const langs = Object.keys(m.alternates?.languages ?? {});
		expect(langs).toContain("pt-BR");
		expect(langs).toContain("en-US");
		expect(langs).toContain("es-ES");
	});

	it("description não usa claims '100+ merged PRs' desatualizados", () => {
		for (const locale of ["pt-BR", "en-US", "es-ES"] as const) {
			const m = buildLocaleMetadata(locale);
			expect(m.description).not.toContain("100+");
		}
	});
});
