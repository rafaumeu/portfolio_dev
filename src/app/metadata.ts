import type { Metadata } from "next";

/**
 * Metadata SEO por idioma — SPEC RF-07 / PLAN F-T7.
 * Site single-page com i18n client-side: a metadata padrão é pt-BR
 * e hreflang cobre os 3 idiomas na mesma URL.
 */

export type SiteLocale = "pt-BR" | "en-US" | "es-ES";

export const SITE_URL = "https://portfoliodev-blush-pi.vercel.app";
export const DEFAULT_SITE_LOCALE: SiteLocale = "pt-BR";

const OG_LOCALE: Record<SiteLocale, string> = {
	"pt-BR": "pt_BR",
	"en-US": "en_US",
	"es-ES": "es_ES",
};

const TITLES: Record<SiteLocale, string> = {
	"pt-BR": "Rafael Zendron | Dev Full Stack, Qualidade de Software e IA",
	"en-US": "Rafael Zendron | Full Stack Developer, Software Quality & AI",
	"es-ES": "Rafael Zendron | Desarrollador Full Stack, Calidad de Software e IA",
};

const DESCRIPTIONS: Record<SiteLocale, string> = {
	"pt-BR":
		"Dev Full Stack com foco em qualidade de software, IA e automação. 1.363 PRs autorais no GitHub, produtos multiplataforma em produção (Piano Louvor JA) e plataformas de career operations (HireMe Agent).",
	"en-US":
		"Full Stack Developer focused on software quality, AI and automation. 1,363 authored PRs on GitHub, multi-platform products in production (AY Worship Piano) and career operations platforms (HireMe Agent).",
	"es-ES":
		"Desarrollador Full Stack enfocado en calidad de software, IA y automatización. 1.363 PRs autorales en GitHub, productos multiplataforma en producción (Piano Loor JA) y plataformas de career operations (HireMe Agent).",
};

export function buildLocaleMetadata(locale: SiteLocale): Metadata {
	return {
		metadataBase: new URL(SITE_URL),
		title: TITLES[locale],
		description: DESCRIPTIONS[locale],
		keywords: [
			"Rafael Zendron",
			"Full Stack Developer",
			"TypeScript",
			"Next.js",
			"React",
			"Software Quality",
			"AI",
			"Web Development",
		],
		authors: [{ name: "Rafael Dias Zendron" }],
		creator: "Rafael Dias Zendron",
		publisher: "Rafael Dias Zendron",
		robots: "index, follow",
		openGraph: {
			type: "website",
			locale: OG_LOCALE[locale],
			url: SITE_URL,
			siteName: "Rafael Zendron Portfolio",
			title: TITLES[locale],
			description: DESCRIPTIONS[locale],
			images: [
				{
					url: "/og-image.png",
					width: 1200,
					height: 630,
					alt: "Rafael Zendron Portfolio",
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: TITLES[locale],
			description: DESCRIPTIONS[locale],
			images: ["/og-image.png"],
			creator: "@rafaumeu",
		},
		icons: {
			icon: "/favicon.ico",
			shortcut: "/favicon-16x16.png",
			apple: "/apple-touch-icon.png",
		},
		manifest: "/manifest.json",
		alternates: {
			canonical: SITE_URL,
			languages: {
				"pt-BR": SITE_URL,
				"en-US": SITE_URL,
				"es-ES": SITE_URL,
			},
		},
		category: "technology",
	};
}

/** JSON-LD Person — dados públicos verificáveis (RF-07). */
export function personJsonLd(): Record<string, unknown> {
	return {
		"@context": "https://schema.org",
		"@type": "Person",
		name: "Rafael Dias Zendron",
		email: "rafael.zendron22@gmail.com",
		url: SITE_URL,
		jobTitle: "Full Stack Developer",
		sameAs: [
			"https://github.com/rafaumeu",
			"https://www.linkedin.com/in/rafael-dias-zendron-528290132/",
		],
		knowsAbout: [
			"TypeScript",
			"Next.js",
			"React",
			"Node.js",
			"PostgreSQL",
			"Software Quality",
			"AI Automation",
		],
	};
}
