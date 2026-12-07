"use client";

import Image from "next/image";
import { useTranslation } from "@/i18n";
import { useState } from "react";
import "@/styles/projects.css";

export interface Project {
	key: string;
	tags: string[];
	github?: string;
	demo?: string;
	image: string;
	badges?: string[];
}

/**
 * Projetos — SPEC RF-03 (onda 1: produtos reais > projetos de curso).
 * Links PÚBLICOS verificados (auditoria curl 2026-12-06, HTTP 200).
 * Repos privados (Estacio Prep, Tesouros, AGENVA) NUNCA são linkados.
 */
export const PROJECTS: Project[] = [
	// --- Destaques (RF-03) ---
	{
		key: "pianoLouvorja",
		tags: ["TypeScript", "Electron", "PWA", "Flutter", "CI/CD"],
		github: "https://github.com/Piano-Louvor-JA/app",
		demo: "https://pianolouvorja.com.br/",
		image: "/images/piano-louvorja-hero.webp",
	},
	{
		key: "hiremeAgent",
		tags: ["Next.js", "AI", "Scraping", "HMAC", "Oracle ARM64"],
		demo: "https://hireme-agent.vercel.app/",
		image: "/images/hireme-agent.webp",
	},
	{
		key: "agenva",
		tags: ["Hono", "PostgreSQL", "Asaas", "Flutter"],
		image: "/images/agenva.svg",
	},
	{
		key: "forum",
		tags: ["DDD", "Fastify", "Prisma", "Next.js"],
		github: "https://github.com/rafaumeu/forum",
		demo: "https://web-ten-ashen-76.vercel.app/",
		image: "/images/forum-v2.webp",
	},
	// --- Secundários ---
	{
		key: "tesourosPortal",
		tags: ["React", "PWA", "PostgreSQL", "Gamification"],
		demo: "https://tesouros-portal.vercel.app/",
		image: "/images/tesouros-portal.webp",
	},
	{
		key: "estacioPrep",
		tags: ["Next.js", "Supabase", "TypeScript"],
		demo: "https://estacio-prep.vercel.app/",
		image: "/images/estacio-prep.webp",
	},
	{
		key: "ignitecall",
		tags: ["React", "Node.js", "WebRTC"],
		github: "https://github.com/rafaumeu/ignitecall-app",
		demo: "https://ignitecall-app.vercel.app/",
		image: "/images/ignitecall.webp",
	},
];

export default function Projects() {
	const { t } = useTranslation();
	const [loadingLink, setLoadingLink] = useState<string | null>(null);

	const handleExternalLink = (url: string) => {
		setLoadingLink(url);
		setTimeout(() => {
			window.open(url, "_blank", "noopener,noreferrer");
			setLoadingLink(null);
		}, 300);
	};

	return (
		<section className="projects-section" id="projects">
			<h2>{t("projects.title")}</h2>
			<p className="projects-subtitle">{t("projects.subtitle")}</p>
			<div className="projects-grid">
				{PROJECTS.map((project) => {
					const nameText = t(`projects.items.${project.key}.name`);
					const altText = `${nameText} screenshot`;
					const demoLabel = `${t("projects.liveDemo")} — ${nameText}`;
					const sourceLabel = `${t("projects.source")} — ${nameText}`;
					const isLoading = loadingLink === project.demo || loadingLink === project.github;
					return (
						<article key={project.key} className="project-card">
							<div className="project-card-image">
								<Image
									src={project.image}
									alt={altText}
									width={400}
									height={225}
									className="project-screenshot"
									loading="lazy"
									{...(!project.image.endsWith(".svg") && {
										placeholder: "blur" as const,
										blurDataURL:
											"data:image/webp;base64,UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoBAAEAAQAcJaQAA3AA/v3AgAA=",
									})}
								/>
							</div>
							<div className="project-card-body">
								<h3>{nameText}</h3>
								<p>{t(`projects.items.${project.key}.description`)}</p>
								<div className="project-tags">
									{project.tags.slice(0, 4).map((tag) => (
										<span key={tag} className="project-tag">
											{tag}
										</span>
									))}
								</div>
								<div className="project-card-footer">
									{project.demo && (
										<a
											href={project.demo}
											className={`project-card-link demo-link ${isLoading ? "loading" : ""}`}
											target="_blank"
											rel="noopener noreferrer"
											aria-label={demoLabel}
											onClick={(e) => {
												e.preventDefault();
												handleExternalLink(project.demo!);
											}}
										>
											{loadingLink === project.demo ? "⏳" : t("projects.liveDemo")}
										</a>
									)}
									{project.github && (
										<a
											href={project.github}
											className={`project-card-link source-link ${isLoading ? "loading" : ""}`}
											target="_blank"
											rel="noopener noreferrer"
											aria-label={sourceLabel}
											onClick={(e) => {
												e.preventDefault();
												handleExternalLink(project.github!);
											}}
										>
											{loadingLink === project.github ? "⏳" : t("projects.source")}
										</a>
									)}
								</div>
							</div>
						</article>
					);
				})}
			</div>
		</section>
	);
}
