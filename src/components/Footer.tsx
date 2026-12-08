"use client";

import { useTranslation } from "@/i18n";
import { GITHUB_URL, LINKEDIN_URL, FIVERR_URL } from "@/data/works";

export default function Footer() {
	const { t } = useTranslation();

	return (
		<footer className="rdz-footer" role="contentinfo">
			<div className="rdz-container rdz-footer-row">
				<span>{t("footer.copyright")}</span>
				<nav className="rdz-footer-links" aria-label="Footer">
					<a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
						GitHub
					</a>
					<span aria-hidden="true">·</span>
					<a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
						LinkedIn
					</a>
					<span aria-hidden="true">·</span>
					<a href={FIVERR_URL} target="_blank" rel="noopener noreferrer">
						Fiverr
					</a>
					<span aria-hidden="true">·</span>
					<a href="/politica-de-privacidade">{t("footer.privacy")}</a>
					<span aria-hidden="true">·</span>
					<a href="/termos-de-uso">{t("footer.terms")}</a>
				</nav>
			</div>
		</footer>
	);
}
