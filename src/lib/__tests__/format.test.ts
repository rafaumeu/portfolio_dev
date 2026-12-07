import { describe, it, expect } from "vitest";
import { formatNumber, formatDate } from "@/lib/format";

describe("formatNumber (Intl por locale)", () => {
	it("pt-BR usa ponto como separador de milhar", () => {
		expect(formatNumber("pt-BR", 1363)).toBe("1.363");
	});

	it("en-US usa vírgula como separador de milhar", () => {
		expect(formatNumber("en-US", 1363)).toBe("1,363");
	});

	it("es-ES usa ponto como separador de milhar", () => {
		expect(formatNumber("es-ES", 1363)).toBe("1.363");
	});

	it("números pequenos sem separador", () => {
		expect(formatNumber("pt-BR", 8)).toBe("8");
		expect(formatNumber("en-US", 8)).toBe("8");
	});
});

describe("formatDate (Intl por locale)", () => {
	it("formata data ISO de forma regional", () => {
		const iso = "2026-12-06";
		expect(formatDate("pt-BR", iso)).toMatch(/\b6\b/);
		expect(formatDate("pt-BR", iso)).toMatch(/dez|dezembro/i);
		expect(formatDate("en-US", iso)).toMatch(/Dec/i);
		expect(formatDate("es-ES", iso)).toMatch(/dic|diciembre/i);
	});
});
