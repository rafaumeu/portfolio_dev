import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import OpenSource from "@/components/OpenSource";
import MotionWrapper from "@/components/MotionWrapper";

export const metadata: Metadata = {
	title: "Contribuições open source | Rafael Zendron",
	description:
		"Pull requests merged em projetos open source (Mattermost, Vercel, Redux, Dokploy) — 1.363 contribuições verificáveis.",
};

export default function OpenSourcePage() {
	return (
		<PageShell>
			<MotionWrapper>
				<OpenSource />
			</MotionWrapper>
		</PageShell>
	);
}
