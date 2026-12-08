"use client";

import { useTranslation } from "@/i18n";
import { WORKS } from "@/data/works";

export default function SelectedWorks() {
	const { t } = useTranslation();

	return (
		<section className="rdz-section" id="projects">
			<div className="rdz-container">
				<p className="eyebrow">{t("works.eyebrow")}</p>
				<h2 className="section-title">{t("works.title")}</h2>
				<p className="section-sub">{t("works.sub")}</p>
				<div className="works-grid">
					{WORKS.map((work) => {
						const label = t(`works.items.${work.key}.link`);
						return (
							<article key={work.key} className="work-card">
								<div className="work-preview">
									<span className="work-preview-index">
										{t(`works.items.${work.key}.kicker`)}
									</span>
									<span className="work-preview-title">
										{t(`works.items.${work.key}.panel`)}
									</span>
									<span className="work-preview-stack">
										{t(`works.items.${work.key}.stack`)}
									</span>
								</div>
								<h3 className="work-title">
									{t(`works.items.${work.key}.title`)}
								</h3>
								<p className="work-description">
									{t(`works.items.${work.key}.description`)}
								</p>
								<a
									className="work-link"
									href={work.href}
									{...(work.href.startsWith("http")
										? { target: "_blank", rel: "noopener noreferrer" }
										: {})}
								>
									{label} →
								</a>
							</article>
						);
					})}
				</div>
			</div>
		</section>
	);
}
