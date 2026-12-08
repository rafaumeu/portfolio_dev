/**
 * Trabalhos Selecionados — SPEC §3 / §5 (labels exatos do Figma 2:27).
 * Links: só produtos públicos verificáveis; AGENVA e Career Context MCP
 * são case studies sem repo público → mailto (honestidade, nunca link 404).
 */
export interface Work {
	key: "piano" | "agenva" | "hireme" | "careerContext";
	href: string;
}

export const WORKS: Work[] = [
	{ key: "piano", href: "https://pianolouvorja.com.br/" },
	{
		key: "agenva",
		href: "mailto:rafael.zendron22@gmail.com?subject=AGENVA%20%2F%20MySchedule%20—%20contribui%C3%A7%C3%A3o",
	},
	{ key: "hireme", href: "https://hireme-agent.vercel.app/" },
	{
		key: "careerContext",
		href: "mailto:rafael.zendron22@gmail.com?subject=Career%20Context%20MCP%20—%20arquitetura",
	},
];

export const LINKEDIN_URL =
	"https://www.linkedin.com/in/rafael-dias-zendron-528290132/";
export const GITHUB_URL = "https://github.com/rafaumeu";
export const FIVERR_URL = "https://br.fiverr.com/rafaelzendron";
export const CONTACT_EMAIL = "rafael.zendron22@gmail.com";
/** Vídeo sob demanda — pedido por e-mail (não existe URL pública verificável). */
export const VIDEO_MAILTO = `mailto:${CONTACT_EMAIL}?subject=V%C3%ADdeo%20de%20apresenta%C3%A7%C3%A3o`;
