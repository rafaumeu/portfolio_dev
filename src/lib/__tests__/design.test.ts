import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { buildContactAction } from "@/components/Contact";

const tokensPath = path.resolve(__dirname, "../../styles/tokens.css");
const globalsPath = path.resolve(__dirname, "../../app/globals.css");

describe("design tokens (F-T2)", () => {
	const tokens = readFileSync(tokensPath, "utf8");

	const requiredTokens = [
		"--bg-base",
		"--bg-surface",
		"--bg-surface-2",
		"--border-subtle",
		"--text-primary",
		"--text-secondary",
		"--accent-cyan",
		"--accent-violet",
		"--accent-ink",
	];

	it("tokens.css existe com as custom properties essenciais (dark + light)", () => {
		for (const token of requiredTokens) {
			expect(tokens, `token ausente: ${token}`).toContain(token);
		}
	});

	it("dark: bg-base azul-marinho profundo (#0B1220 range) e acentos ciano/violeta", () => {
		expect(tokens).toMatch(/\[data-theme="dark"\][\s\S]*?--bg-base:\s*#0B1220/i);
		// Valores EFETIVOS pós-QA (globals.css vencia o import pré-F1) — F1.
		expect(tokens).toMatch(/--accent-cyan:\s*#06b6d4/i);
		expect(tokens).toMatch(/--accent-violet:\s*#8B5CF6/i);
	});

	it("light: accent-cyan #0891B2 (AA sobre fundo claro)", () => {
		expect(tokens).toMatch(/\[data-theme="light"\][\s\S]*?--accent-cyan:\s*#0891b2/i);
	});

	it("globals.css importa tokens.css", () => {
		expect(readFileSync(globalsPath, "utf8")).toContain("tokens.css");
	});

	it("F1: globals.css NÃO define variáveis de tema duplicadas (tokens.css é a única fonte)", () => {
		const globals = readFileSync(globalsPath, "utf8");
		expect(globals).not.toMatch(/--(bg-base|text-primary|border-subtle|accent-(cyan|violet|purple))\s*:/);
	});
});

describe("scroll-margin-top (RF-05.6 header fixo)", () => {
	it("globals.css define scroll-margin-top para sections", () => {
		expect(readFileSync(globalsPath, "utf8")).toMatch(/scroll-margin-top:\s*\d+px/);
	});
});

describe("prefers-reduced-motion (RF-06)", () => {
	it("globals.css respeita prefers-reduced-motion", () => {
		expect(readFileSync(globalsPath, "utf8")).toMatch(/prefers-reduced-motion:\s*reduce/);
	});
});

describe("contact form honesto (F-T8)", () => {
	it("sem credencial Web3Forms → mailto: com subject/body (nunca success fake)", () => {
		const action = buildContactAction({ name: "Ada", email: "ada@x.com", message: "Olá, quero um orçamento" }, "");
		expect(action.startsWith("mailto:rafael.zendron22@gmail.com")).toBe(true);
		expect(action).toContain("subject=");
		expect(action).toContain("body=");
	});

	it("com credencial Web3Forms → action web3forms", () => {
		const action = buildContactAction({ name: "Ada", email: "ada@x.com", message: "Olá" }, "KEY123");
		expect(action).toBe("https://api.web3forms.com/submit");
	});
});
