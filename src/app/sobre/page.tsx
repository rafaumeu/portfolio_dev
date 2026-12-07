import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import About from "@/components/About";
import Certifications from "@/components/Certifications";
import MotionWrapper from "@/components/MotionWrapper";

export const metadata: Metadata = {
	title: "Experiência e certificados | Rafael Zendron",
	description:
		"Trajetória, stack e certificações Rocketseat de Rafael Dias Zendron.",
};

export default function SobrePage() {
	return (
		<PageShell>
			<MotionWrapper>
				<About />
			</MotionWrapper>
			<MotionWrapper delay={0.1}>
				<Certifications />
			</MotionWrapper>
		</PageShell>
	);
}
