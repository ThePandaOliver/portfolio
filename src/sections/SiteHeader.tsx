import Card from "@/components/card";

export default function SiteHeader() {
	return (
		<Card className={"container mx-auto my-8 w-full rounded-full"}>
			<nav className="flex justify-between items-center py-4 px-6">
				<a href="/" className="text-2xl font-bold">My Portfolio</a>
				<ul className="flex space-x-4">
					<li><a href="#about">About</a></li>
					<li><a href="#projects">Projects</a></li>
					<li><a href="#modding">Modding</a></li>
					<li><a href="#partnership">Partnership</a></li>
					<li><a href="#contact">Contact</a></li>
				</ul>
			</nav>
		</Card>
	)
}