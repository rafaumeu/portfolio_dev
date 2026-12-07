"use client";

import { useTranslation } from "@/i18n";

export default function Skills() {
	const { t } = useTranslation();
	const stack: string[] = [
		"TypeScript",
		"React / Next.js",
		"Node.js",
		"PostgreSQL",
		"Vue / Nuxt",
		"Flutter",
	];
	const quality: string[] = [
		"Playwright",
		"Docker",
		"GitHub Actions",
		"CI/CD",
		"MCP",
		t("skills.aiAutomation"),
	];

	return (
		<section className="rdz-section" id="competencias">
			<div className="rdz-container">
				<p className="eyebrow">{t("skills.eyebrow")}</p>
				<h2 className="section-title">{t("skills.title")}</h2>
				<p className="section-sub">{t("skills.sub")}</p>
				<p className="chip-row-label">{t("skills.stackLabel")}</p>
				<ul className="chip-row" aria-label={t("skills.stackLabel")}>
					{stack.map((skill) => (
						<li key={skill} className="chip">
							{skill}
						</li>
					))}
				</ul>
				<p className="chip-row-label">{t("skills.qualityLabel")}</p>
				<ul className="chip-row" aria-label={t("skills.qualityLabel")}>
					{quality.map((skill) => (
						<li key={skill} className="chip">
							{skill}
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
