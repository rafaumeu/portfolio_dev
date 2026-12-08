"use client";

import type { ReactNode } from "react";
import ClientProviders from "@/components/ClientProviders";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Analytics from "@/components/Analytics";
import CookieBanner from "@/components/CookieBanner";
import SkipToContent from "@/components/SkipToContent";
import "@/styles/skip-content.css";

/** Casca compartilhada das páginas (Nav + main + Footer + LGPD). */
export default function PageShell({ children }: { children: ReactNode }) {
	return (
		<ClientProviders>
			<SkipToContent />
			<Nav />
			<main id="main-content" tabIndex={-1}>
				{children}
			</main>
			<Footer />
			<Analytics />
			<CookieBanner />
		</ClientProviders>
	);
}
