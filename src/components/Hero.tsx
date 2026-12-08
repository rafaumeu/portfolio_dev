"use client";

import { useTranslation } from "@/i18n";
import { FaGithub, FaLinkedinIn, FaPlay } from "react-icons/fa";
import "@/styles/hero.css";

const GITHUB_URL = "https://github.com/rafaumeu";
const LINKEDIN_URL =
	"https://www.linkedin.com/in/rafael-dias-zendron-528290132/";
const CV_URL = "/cv-rafael-zendron.pdf";
/** Vídeo sob demanda — pedido por e-mail (não inventamos URL de vídeo). */
const VIDEO_MAILTO =
	"mailto:rafael.zendron22@gmail.com?subject=V%C3%ADdeo%20de%20apresenta%C3%A7%C3%A3o";

export default function Hero() {
	const { t } = useTranslation();

	const scrollToProjects = () => {
		document
			.getElementById("projects")
			?.scrollIntoView({ behavior: "smooth" });
	};

	return (
		<section className="hero" id="home">
			<div className="hero-copy">
				<p className="hero-badge">
					<span className="hero-badge-dot" aria-hidden="true" />
					{t("hero.badge")}
				</p>
				<h1 className="hero-headline">{t("hero.headline")}</h1>
				<p className="hero-identity">{t("hero.identity")}</p>
				<p className="hero-paragraph">{t("hero.paragraph")}</p>
				<div className="hero-ctas">
					<button
						onClick={scrollToProjects}
						className="btn btn-primary"
						type="button"
					>
						{t("hero.ctaProjects")}
					</button>
					<a
						href={CV_URL}
						download="Rafael-Dias-Zendron-CV.pdf"
						className="btn btn-secondary"
					>
						{t("hero.ctaCV")}
					</a>
				</div>
				<ul className="hero-social">
					<li>
						<a
							href={GITHUB_URL}
							target="_blank"
							rel="noopener noreferrer"
						>
							<FaGithub aria-hidden="true" />
							{t("hero.social.github")}
						</a>
					</li>
					<li>
						<a
							href={LINKEDIN_URL}
							target="_blank"
							rel="noopener noreferrer"
						>
							<FaLinkedinIn aria-hidden="true" />
							{t("hero.social.linkedin")}
						</a>
					</li>
					<li>
						<a href={VIDEO_MAILTO}>
							<FaPlay aria-hidden="true" />
							{t("hero.social.video")}
						</a>
					</li>
				</ul>
			</div>
			<aside className="hero-card" aria-label={t("hero.card.name")}>
				<span className="hero-card-logo">{t("hero.card.brand")}</span>
				<span className="hero-card-name">{t("hero.card.name")}</span>
				<span className="hero-card-tagline">{t("hero.card.tagline")}</span>
				<span className="hero-card-location">{t("hero.card.location")}</span>
				<span className="hero-card-remote">{t("hero.card.remote")}</span>
			</aside>
		</section>
	);
}
