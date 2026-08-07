import {navLinks} from "@/data/portfolio";

export function SiteHeader() {
	return (
		<header className="fixed inset-x-0 top-0 z-30 px-4 py-4">
			<nav
				className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-[#08142d]/75 px-4 py-2.5 shadow-2xl shadow-blue-950/20 backdrop-blur-xl"
				aria-label="Main navigation">
				<a href="#hero" className="flex items-center gap-2 font-bold tracking-tight">
					<span
						className="grid size-8 place-items-center rounded-full bg-blue-400 text-sm text-[#071126]">P</span>
					<span>The Panda Oliver</span>
				</a>
				<div className="hidden items-center gap-1 sm:flex">
					{navLinks.map((link) => (
						<a key={link.href} href={link.href}
						   className="rounded-full px-3 py-2 text-sm text-white/60 transition hover:bg-white/10 hover:text-white">
							{link.label}
						</a>
					))}
				</div>
				<a href="#contact"
				   className="rounded-full bg-white px-4 py-2 text-sm font-bold text-[#08142d] transition hover:bg-blue-100">Let&apos;s
					talk</a>
			</nav>
		</header>
	);
}