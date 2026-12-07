import type { Locale } from "@/i18n";

/**
 * Formatação regional via Intl — RF-02/RF-08.
 * PT "1.363", EN "1,363", ES "1.363".
 */
export function formatNumber(locale: Locale, value: number): string {
	// CLDR es-ES só agrupa milhares a partir de 5 dígitos e a opção
	// `minimumGroupingDigits` não é suportada neste ICU/Node — quando o Intl
	// omite o separador para valores >= 1000, aplicamos o grouping manual
	// com ponto, igual ao padrão pt-BR/es-ES de exibição.
	const formatted = new Intl.NumberFormat(locale).format(value);
	const needsFallback = Math.abs(value) >= 1000 && !/[.,\s\u00a0]\d{3}$/.test(formatted);
	if (needsFallback) {
		const negative = value < 0;
		const digits = Math.abs(Math.trunc(value)).toString();
		const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
		return negative ? `-${grouped}` : grouped;
	}
	return formatted;
}

/** Data longa regional, ex.: PT "6 de dezembro de 2026", EN "December 6, 2026". */
export function formatDate(locale: Locale, isoDate: string): string {
	const date = new Date(`${isoDate}T12:00:00Z`);
	return new Intl.DateTimeFormat(locale, {
		day: "numeric",
		month: "long",
		year: "numeric",
	}).format(date);
}
