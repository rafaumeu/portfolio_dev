#!/usr/bin/env node
/**
 * check-links.mjs — RF-05.3/RF-09: 0 links quebrados.
 * Varre os hrefs dos HTMLs exportados (out/) + links de projetos do código,
 * faz HTTP real e reporta status >= 400 ou falha de rede.
 * Uso: node scripts/check-links.mjs [--only-external]
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve(process.cwd(), "out");
const HREF_RE = /href="([^"]+)"/g;
const SKIP = /^(#|mailto:|tel:|data:)/;
const results = [];
const SITE_URL = "https://portfoliodev-blush-pi.vercel.app";

function walkHtml(dir, acc = []) {
	for (const entry of readdirSync(dir)) {
		const full = path.join(dir, entry);
		if (statSync(full).isDirectory()) {
			if (entry === "_next" || entry === "images") continue;
			walkHtml(full, acc);
		} else if (entry.endsWith(".html")) {
			acc.push(full);
		}
	}
	return acc;
}

function collectHrefs() {
	const urls = new Set();
	for (const file of walkHtml(OUT_DIR)) {
		const html = readFileSync(file, "utf8");
		for (const match of html.matchAll(HREF_RE)) {
			const href = match[1];
			if (SKIP.test(href)) continue;
			if (href.startsWith("/")) {
				// rota interna do export estático — validamos existência do arquivo
				const target = href.split(/[?#]/)[0];
				const file = target === "/" ? path.join(OUT_DIR, "index.html") : path.join(OUT_DIR, `${target}.html`);
				let alt = path.join(OUT_DIR, target);
				if (!statSync(file, { throwIfNoEntry: false }) && !statSync(alt, { throwIfNoEntry: false })?.isFile()) {
					alt = path.join(OUT_DIR, target, "index.html");
				}
				if (!statSync(file, { throwIfNoEntry: false }) && !statSync(alt, { throwIfNoEntry: false })) {
					results.push({ url: href, source: path.relative(OUT_DIR, file), status: "MISSING_LOCAL" });
				}
				continue;
			}
			if (href.startsWith("http")) urls.add(href);
		}
	}
	return urls;
}

async function check(url) {
	try {
		const response = await fetch(url, {
			redirect: "follow",
			headers: { "User-Agent": "portfolio-link-checker/1.0" },
		});
		results.push({ url, status: response.status });
	} catch (error) {
		results.push({ url, status: `ERR ${error.message}` });
	}
}

const external = collectHrefs();
// links de projetos + distribuição (RF-05 auditoria) também entram na checagem
const PROJECT_LINKS = [
	"https://pianolouvorja.com.br/",
	"https://hireme-agent.vercel.app/",
	"https://web-ten-ashen-76.vercel.app/",
	"https://tesouros-portal.vercel.app/",
	"https://estacio-prep.vercel.app/",
	"https://ignitecall-app.vercel.app/",
	"https://github.com/Piano-Louvor-JA/app",
	"https://github.com/Piano-Louvor-JA/web",
	"https://github.com/Piano-Louvor-JA/api",
	"https://github.com/Piano-Louvor-JA/site",
	"https://github.com/rafaumeu/forum",
	"https://github.com/rafaumeu/ignitecall-app",
	"https://apps.microsoft.com/detail/9N1WPDQKFLR9",
	"https://github.com/rafaumeu",
	SITE_URL,
];
for (const url of PROJECT_LINKS) external.add(url);

console.log(`Checando ${external.size} links externos + links locais do export...`);
await Promise.all([...external].map((url) => check(url)));

// Domínios com anti-bot que respondem 999/403 a clientes HTTP não-navegador.
// Verificados manualmente (browser) em 2026-12-07 — páginas existem e são públicas.
const ANTI_BOT = [
	{ host: "linkedin.com", statuses: [999] },
	{ host: "fiverr.com", statuses: [403] },
];
function isAntiBot(url, status) {
	const host = new URL(url).hostname.replace(/^www\./, "");
	return ANTI_BOT.some((e) => host.endsWith(e.host) && e.statuses.includes(status));
}

const broken = results.filter((r) => {
	if (r.status === "MISSING_LOCAL") return true;
	if (typeof r.status !== "number") return true;
	if (r.status >= 400 && !isAntiBot(r.url, r.status)) return true;
	return false;
});
for (const r of results) {
	const ok = !broken.includes(r);
	console.log(`${ok ? "OK " : "BROKEN"} ${String(r.status).padEnd(4)} ${r.url}${r.source ? ` (em ${r.source})` : ""}`);
}
console.log(`\nTotal: ${results.length} | Quebrados: ${broken.length}`);
process.exit(broken.length > 0 ? 1 : 0);
