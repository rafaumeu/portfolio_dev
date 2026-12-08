"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "@/i18n";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";
import "@/styles/nav.css";

const NAV_KEYS = [
	{ labelKey: "nav.projects", href: "/#projects" },
	{ labelKey: "nav.experience", href: "/sobre" },
	{ labelKey: "nav.services", href: "/#competencias" },
];

export default function Nav() {
	const [isOpen, setIsOpen] = useState(false);
	const navRef = useRef<HTMLElement>(null);
	const menuId = "mobile-menu";
	const { t } = useTranslation();

	const close = useCallback(() => setIsOpen(false), []);

	useEffect(() => {
		if (!isOpen) return;

		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				close();
				return;
			}

			if (e.key === "Tab" && navRef.current) {
				const focusable = navRef.current.querySelectorAll<HTMLElement>(
					'a, button, [tabindex]:not([tabindex="-1"])',
				);
				if (focusable.length === 0) return;

				const first = focusable[0];
				const last = focusable[focusable.length - 1];

				if (e.shiftKey && document.activeElement === first) {
					e.preventDefault();
					last.focus();
				} else if (!e.shiftKey && document.activeElement === last) {
					e.preventDefault();
					first.focus();
				}
			}
		};

		document.addEventListener("keydown", handleKeyDown);
		document.body.style.overflow = "hidden";

		const firstLink = navRef.current?.querySelector<HTMLAnchorElement>("a");
		firstLink?.focus();

		return () => {
			document.removeEventListener("keydown", handleKeyDown);
			document.body.style.overflow = "";
		};
	}, [isOpen, close]);

	const scrollTo = (id: string) => {
		const el = document.getElementById(id);
		if (el) el.scrollIntoView({ behavior: "smooth" });
		else window.location.assign(`/#${id}`);
	};

	return (
		<nav className="nav" ref={navRef}>
			<div className="nav-inner">
				<a className="nav-brand" href="/#home" onClick={close}>
						<span className="nav-brand-logo">
							{t("nav.brand")}
							<span className="nav-brand-dot">.</span>
						</span>
						<span className="nav-brand-name">{t("nav.name")}</span>
					</a>
					<ul
						className={`nav-links ${isOpen ? "nav-links--open" : ""}`}
						id={menuId}
					>
						{NAV_KEYS.map((link, index) => (
							<li key={link.href}>
								<a
									href={link.href}
									onClick={close}
									style={{ "--index": index } as React.CSSProperties}
								>
									{t(link.labelKey)}
								</a>
							</li>
						))}
					</ul>
					<div className="nav-actions">
					<LanguageToggle />
					<ThemeToggle />
					<button
						className="nav-contact btn btn-secondary"
						onClick={() => {
							close();
							scrollTo("contact");
						}}
						type="button"
					>
						{t("nav.contact")}
					</button>
					<button
						className="nav-hamburger"
						onClick={() => setIsOpen((prev) => !prev)}
						aria-expanded={isOpen}
						aria-controls={menuId}
						aria-label={t("nav.toggle")}
						type="button"
					>
						<span className={`nav-hamburger-line ${isOpen ? "open" : ""}`} />
						<span className={`nav-hamburger-line ${isOpen ? "open" : ""}`} />
						<span className={`nav-hamburger-line ${isOpen ? "open" : ""}`} />
					</button>
					</div>
					</div>
					</nav>
					);
					}
