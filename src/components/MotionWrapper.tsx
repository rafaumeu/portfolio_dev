import type { ReactNode } from "react";

interface MotionWrapperProps {
	children: ReactNode;
	delay?: number;
	className?: string;
}

/**
 * Fade-in CSS (LCP mobile): revela o conteúdo no primeiro paint, sem esperar
 * hidratação do framer-motion — o opacity:0 pré-JS custava ~3.7s de
 * element render delay no LCP mobile. Respeita prefers-reduced-motion via CSS.
 */
export default function MotionWrapper({
	children,
	delay = 0,
	className,
}: Readonly<MotionWrapperProps>) {
	return (
		<div
			className={`motion-fade${className ? ` ${className}` : ""}`}
			style={delay ? { animationDelay: `${delay}s` } : undefined}
		>
			{children}
		</div>
	);
}
