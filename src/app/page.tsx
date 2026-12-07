import PageShell from "@/components/PageShell";
import Hero from "@/components/Hero";
import SelectedWorks from "@/components/SelectedWorks";
import Skills from "@/components/Skills";
import Journey from "@/components/Journey";
import CtaFinal from "@/components/CtaFinal";
import MotionWrapper from "@/components/MotionWrapper";

/** Home RDZ — SPEC §3: Header → Hero → Trabalhos (2×2) → Competências → Trajetória → CTA → Footer. */
export default function Home() {
	return (
		<PageShell>
			<MotionWrapper>
				<Hero />
			</MotionWrapper>
			<MotionWrapper delay={0.1}>
				<SelectedWorks />
			</MotionWrapper>
			<MotionWrapper delay={0.2}>
				<Skills />
			</MotionWrapper>
			<MotionWrapper delay={0.2}>
				<Journey />
			</MotionWrapper>
			<MotionWrapper delay={0.3}>
				<CtaFinal />
			</MotionWrapper>
		</PageShell>
	);
}
