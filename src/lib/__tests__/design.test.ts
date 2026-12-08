import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

const tokensPath = path.resolve(__dirname, "../../styles/tokens.css");
const globalsPath = path.resolve(__dirname, "../../app/globals.css");
const layoutPath = path.resolve(__dirname, "../../app/layout.tsx");

describe("design tokens RDZ (SPEC-FIDELIDADE-VISUAL §1)", () => {
	const tokens = readFileSync(tokensPath, "utf8");

	it("tokens RDZ completos em :root (light)", () => {
		for (const token of [
			"--rdz-surface-page",
			"--rdz-surface-card",
			"--rdz-text-secondary",
			"--rdz-text-primary",
			"--rdz-brand-accent",
			"--rdz-text-on-accent",
			"--rdz-border-subtle",
			"--rdz-brand-secondary",
			"--rdz-surface-hover",
			"--rdz-brand-hover",
			"--rdz-brand-pressed",
			"--rdz-border-focus",
			"--rdz-border-strong",
			"--rdz-state-success",
			"--rdz-layout-max-content",
		]) {
			expect(tokens, `token ausente: ${token}`).toContain(token);
		}
	});

	it("dark: teal #52E3DA e navy #0B1220 exatos", () => {
		expect(tokens).toMatch(/\[data-theme="dark"\][\s\S]*?--rdz-surface-page:\s*#0B1220/i);
		expect(tokens).toMatch(/--rdz-brand-accent:\s*#52E3DA/i);
	});

	it("light: accent #087F80 (AA sobre fundo claro)", () => {
		expect(tokens).toMatch(/--rdz-brand-accent:\s*#087F80/i);
	});

	it("compat: --accent mapeado para var(--rdz-brand-accent)", () => {
		expect(tokens).toMatch(/--accent:\s*var\(--rdz-brand-accent\)/);
		expect(tokens).toMatch(/--text-primary:\s*var\(--rdz-text-primary\)/);
		expect(tokens).toMatch(/--bg-base:\s*var\(--rdz-surface-page\)/);
		expect(tokens).toMatch(/--surface-card:\s*var\(--rdz-surface-card\)/);
		expect(tokens).toMatch(/--border-subtle:\s*var\(--rdz-border-subtle\)/);
	});

	it("painel de projeto: preview escuro fixo nos dois temas", () => {
		expect(tokens).toMatch(/--rdz-surface-preview:\s*#0B1220/);
	});

	it("globals.css importa tokens.css e rdz.css; sem hex de tema fora de tokens", () => {
		const globals = readFileSync(globalsPath, "utf8");
		expect(globals).toContain("tokens.css");
		expect(globals).toContain("rdz.css");
		expect(globals).not.toMatch(/--(rdz-[a-z-]+|bg-base|text-primary|border-subtle)\s*:\s*#/);
	});

	it("Geist via pacote self-hosted aplicado no layout", () => {
		const layout = readFileSync(layoutPath, "utf8");
		expect(layout).toContain('from "geist/font/sans"');
		expect(layout).toContain("GeistSans.variable");
	});
});

describe("scroll-margin-top (header fixo)", () => {
	it("globals.css define scroll-margin-top para sections", () => {
		expect(readFileSync(globalsPath, "utf8")).toMatch(/scroll-margin-top:\s*\d+px/);
	});
});

describe("prefers-reduced-motion", () => {
	it("globals.css respeita prefers-reduced-motion", () => {
		expect(readFileSync(globalsPath, "utf8")).toMatch(/prefers-reduced-motion:\s*reduce/);
	});
});

describe("focus visível AA (SPEC §4)", () => {
	it("focus-visible 2px var(--rdz-border-focus)", () => {
		expect(readFileSync(globalsPath, "utf8")).toMatch(
			/outline:\s*2px\s*solid\s*var\(--rdz-border-focus\)/,
		);
	});
});
