import { test, expect, type Page } from "@playwright/test";

/** URLs externas verificadas na auditoria (RF-05.3) — devem responder < 400. */
const EXTERNAL_LINKS = [
	"https://pianolouvorja.com.br/",
	"https://hireme-agent.vercel.app/",
	"https://web-ten-ashen-76.vercel.app/",
	"https://tesouros-portal.vercel.app/",
	"https://estacio-prep.vercel.app/",
	"https://ignitecall-app.vercel.app/",
	"https://github.com/Piano-Louvor-JA/app",
	"https://github.com/rafaumeu/forum",
	"https://github.com/rafaumeu/ignitecall-app",
	"https://apps.microsoft.com/detail/9N1WPDQKFLR9",
];

async function loadWithLocale(page: Page, locale: string) {
	await page.addInitScript(
		([l]) => {
			localStorage.setItem("locale", l as string);
			localStorage.removeItem("theme");
		},
		[locale],
	);
	await page.goto("/");
	await expect(page.locator("#projects")).toBeVisible();
}

test.describe("home — 3 idiomas (RF-08)", () => {
	for (const locale of ["pt-BR", "en-US", "es-ES"]) {
		test(`carrega em ${locale} com headline e grade RDZ`, async ({ page }) => {
			const consoleErrors: string[] = [];
			page.on("console", (msg) => {
				if (msg.type() === "error") consoleErrors.push(msg.text());
			});
			await loadWithLocale(page, locale);
			await expect(page.locator("html")).toHaveAttribute("lang", locale);
			// Home RDZ: hero 2 col + 4 painéis de trabalho (SPEC §3)
			await expect(page.locator(".hero-headline")).toBeVisible();
			await expect(page.locator(".work-card")).toHaveCount(4);
			// zero erros de console (RF-09)
			expect(consoleErrors, `erros de console: ${consoleErrors.join(" | ")}`).toEqual([]);
		});
	}
});

test("probes runtime RDZ: tokens servidos, header flex, Geist (SPEC §6.2)", async ({ page }) => {
	await loadWithLocale(page, "pt-BR");
	const css = await page.evaluate(async () => {
		const sheets = Array.from(
			document.styleSheets as unknown as Iterable<{ href: string | null }>,
		);
		const sheet = sheets.find((s) => s.href?.includes("_next"));
		return sheet && sheet.href ? await (await fetch(sheet.href)).text() : "";
	});
	expect(css).toContain("--rdz-brand-accent");
	expect(css.toLowerCase()).toContain("#52e3da");
	const headerDisplay = await page
		.locator(".nav-inner")
		.evaluate((el) => getComputedStyle(el).display);
	expect(headerDisplay).toBe("flex");
	const font = await page
		.locator(".hero-headline")
		.evaluate((el) => getComputedStyle(el).fontFamily);
	expect(font.toLowerCase()).toContain("geist");
});

test("rotas migradas: /sobre e /open-source respondem (SPEC §5)", async ({ page }) => {
	await page.addInitScript(() => localStorage.setItem("locale", "pt-BR"));
	await page.goto("/sobre");
	await expect(page.getByRole("heading", { name: /sobre mim/i })).toBeVisible();
	await page.goto("/open-source");
	await expect(page.getByRole("heading", { name: /open source/i })).toBeVisible();
});

test("toggle de idioma via UI (PT → EN → ES)", async ({ page }) => {
	await page.addInitScript(() => localStorage.removeItem("locale"));
	await page.goto("/");
	await expect(page.locator("#projects")).toBeVisible();
	const toggle = page.getByRole("group", { name: "Language selector" });
	await toggle.getByRole("button", { name: "EN" }).click();
	await expect(page.locator("html")).toHaveAttribute("lang", "en-US");
	await toggle.getByRole("button", { name: "ES" }).click();
	await expect(page.locator("html")).toHaveAttribute("lang", "es-ES");
});

test("toggle de tema light/dark (RF-06)", async ({ page }) => {
	await page.goto("/");
	await expect(page.locator("#projects")).toBeVisible();
	const html = page.locator("html");
	await expect(html).toHaveAttribute("data-theme", "dark");
	await page.getByRole("button", { name: /light|claro|luz/i }).click();
	await expect(html).toHaveAttribute("data-theme", "light");
	await page.getByRole("button", { name: /dark|escuro/i }).click();
	await expect(html).toHaveAttribute("data-theme", "dark");
});

test("âncoras de seção sem overlay do header (RF-05.6)", async ({ page }) => {
	await page.goto("/");
	await expect(page.locator("#projects")).toBeVisible();
	const margin = await page
		.locator("#projects")
		.evaluate((el) => parseInt(getComputedStyle(el).scrollMarginTop, 10));
	expect(margin).toBeGreaterThanOrEqual(64);
	await page.locator('a[href*="#projects"], button').first();
	await page.evaluate(() => document.getElementById("projects")?.scrollIntoView());
	await page.waitForTimeout(300);
	const rect = await page
		.locator("#projects")
		.evaluate((el) => el.getBoundingClientRect().top);
	// header 64px + margem: título da seção não pode ficar sob o header
	expect(rect).toBeGreaterThanOrEqual(0);
});

test("links externos respondem < 400 (RF-05.3)", async ({ request }) => {
	test.setTimeout(120_000);
	for (const url of EXTERNAL_LINKS) {
		const response = await request.get(url, {
			maxRedirects: 5,
			failOnStatusCode: false,
		});
		expect(
			response.status(),
			`link quebrado: ${url} → ${response.status()}`,
		).toBeLessThan(400);
	}
});
