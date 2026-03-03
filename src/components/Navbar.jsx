"use client";
import { useState, useEffect } from "react";
import { Sheet, SheetTrigger, SheetContent } from "./ui/sheet.jsx";
import ModeToggle from "./ModeToggle.jsx";
import { Menu } from "lucide-react";

const routes = {
	en: {
		home: "/",
		about: "/#about",
		instructions: "/instructions",
		referral: "/referral",
		faq: "/faq",
		switch: "/fr",
		switchLabel: "Français",
		homeLabel: "Home",
		aboutLabel: "About",
		instructionsLabel: "Patient Instructions",
		referralLabel: "Referral Form",
		faqLabel: "FAQ",
	},
	fr: {
		home: "/fr/",
		about: "/fr/#about",
		instructions: "/fr/instructions",
		referral: "/fr/formulaire",
		faq: "/fr/faq",
		switch: "/",
		switchLabel: "English",
		homeLabel: "Accueil",
		aboutLabel: "À propos",
		instructionsLabel: "Instructions patient",
		referralLabel: "Formulaire de référence",
		faqLabel: "FAQ",
	},
};

// Map paths between languages
const pathMapping = {
	en: {
		"/": "/fr/",
		"/instructions": "/fr/instructions",
		"/referral": "/fr/formulaire",
		"/faq": "/fr/faq",
	},
	fr: {
		"/fr/": "/",
		"/fr": "/",
		"/fr/instructions": "/instructions",
		"/fr/formulaire": "/referral",
		"/fr/faq": "/faq",
	},
};

export default function Navbar({ locale = "en", currentPath = "/" }) {
	const r = routes[locale];

	// Get the language-switched path, defaulting to home if not found
	const switchPath =
		pathMapping[locale][currentPath] || (locale === "en" ? "/fr/" : "/");
	const [scrolled, setScrolled] = useState(false);
	const [open, setOpen] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 10);
		window.addEventListener("scroll", onScroll);
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	const menuItems = ["home", "about", "instructions", "referral", "faq"];

	return (
		<nav
			className={`sticky top-0 z-50 backdrop-blur bg-white/70 dark:bg-dark-bg/70 p-4 transition-shadow ${
				scrolled ? "shadow-sm" : ""
			}`}
		>
			<div className="flex items-center justify-between max-w-7xl mx-auto px-4">
				{/* Logo / Site title */}
				<a href={r.home} className="flex items-center space-x-2">
					<span className="text-primary font-bold text-lg">
						Neurophysiology Department
					</span>
				</a>

				{/* Desktop links */}
				<ul className="hidden md:flex space-x-6 items-center">
					{menuItems.map((key) => (
						<li key={key}>
							<a
								href={r[key]}
								className="text-neutral-dark dark:text-slate-200 hover:text-primary dark:hover:text-primary transition-colors"
							>
								{r[`${key}Label`]}
							</a>
						</li>
					))}
					<li className="flex items-center space-x-2">
						<ModeToggle />
						<a
							href={switchPath}
							className="font-semibold text-primary hover:text-secondary transition-colors"
						>
							{r.switchLabel}
						</a>
					</li>
				</ul>

				{/* Mobile burger */}
				<div className="md:hidden flex items-center space-x-4">
					<ModeToggle />
					<a href={switchPath} className="font-semibold text-primary">
						{r.switchLabel}
					</a>
					<Sheet open={open} onOpenChange={setOpen}>
						<SheetTrigger asChild>
							<button aria-label="Open menu">
								<Menu />
							</button>
						</SheetTrigger>
						<SheetContent position="right" className="p-4">
							<ul className="space-y-4 mt-8">
								{menuItems.map((key) => (
									<li key={key}>
										<a
											href={r[key]}
											onClick={() => setOpen(false)}
											className="block text-lg text-neutral-dark dark:text-slate-200"
										>
											{r[`${key}Label`]}
										</a>
									</li>
								))}
							</ul>
						</SheetContent>
					</Sheet>
				</div>
			</div>
		</nav>
	);
}
