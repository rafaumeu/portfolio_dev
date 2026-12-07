import "@/app/globals.css";
import "@/styles/performance.css";
import { buildLocaleMetadata, personJsonLd, DEFAULT_SITE_LOCALE } from "@/app/metadata";

export const metadata = {
	...buildLocaleMetadata(DEFAULT_SITE_LOCALE),
	other: {
		"script:ld+json": [personJsonLd()],
	},
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="pt-BR" data-theme="dark">
			<body>{children}</body>
		</html>
	);
}
