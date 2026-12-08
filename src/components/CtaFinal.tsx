"use client";

import { useTranslation } from "@/i18n";
import { CONTACT_EMAIL, LINKEDIN_URL } from "@/data/works";

export default function CtaFinal() {
	const { t } = useTranslation();

	return (
		<section className="rdz-section" id="contact">
			<div className="rdz-container">
				<div className="cta-card">
					<p className="eyebrow">{t("cta.eyebrow")}</p>
					<h2 className="cta-title">{t("cta.title")}</h2>
					<p className="cta-text">{t("cta.text")}</p>
					<div className="cta-actions">
						<a
							className="btn btn-primary"
							href={`mailto:${CONTACT_EMAIL}?subject=Contato%20via%20portf%C3%B3lio`}
						>
							{t("cta.contact")}
						</a>
						<a
							className="btn btn-secondary"
							href={LINKEDIN_URL}
							target="_blank"
							rel="noopener noreferrer"
						>
							{t("cta.linkedin")}
						</a>
					</div>
				</div>
			</div>
		</section>
	);
}
