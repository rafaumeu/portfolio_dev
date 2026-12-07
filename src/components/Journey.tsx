"use client";

import { useTranslation } from "@/i18n";
import { VIDEO_MAILTO } from "@/data/works";

export default function Journey() {
	const { t } = useTranslation();

	return (
		<section className="rdz-section" id="trajetoria">
			<div className="rdz-container">
				<p className="eyebrow">{t("journey.eyebrow")}</p>
				<h2 className="section-title">{t("journey.title")}</h2>
				<p className="section-sub">{t("journey.sub")}</p>
				<div className="journey-actions">
					<a className="btn btn-secondary" href="/sobre">
						{t("journey.ctaExperience")}
					</a>
					<a className="btn btn-secondary" href={VIDEO_MAILTO}>
						{t("journey.ctaVideo")}
					</a>
				</div>
			</div>
		</section>
	);
}
