export function SiteFooter() {
	return <footer
		className="mx-auto flex max-w-6xl flex-col gap-3 border-t border-white/10 px-4 py-8 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between">
		<span>© {new Date().getFullYear()} Oliver Froberg</span><span>Software, games &amp; good ideas.</span></footer>;
}