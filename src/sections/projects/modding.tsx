import Card from "@/components/card";
import Button from "@/components/button";
import {moddingStats, personal} from "@/data/portfolio";
import {TbArrowUpRight} from "react-icons/tb";

export function ModdingSection() {
	return (
		<section id="modding" className="mx-auto max-w-6xl px-4 py-28">
			<Card className="w-full overflow-visible p-6 sm:p-10">
				<div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
					<div><p className="eyebrow">The Panda Oliver</p><h2 className="section-title">Built for
						players.<br/><span className="text-blue-300">Loved by millions.</span></h2><p
						className="mt-6 max-w-lg leading-7 text-white/60">Minecraft modding is where it all started. I
						create polished, open-source mods that make everyday play feel more natural, expressive, and
						fun.</p>
						<div className="mt-7 flex flex-wrap gap-3"><Button
							href={personal.links.curseforge}>CurseForge <TbArrowUpRight/></Button><Button
							href={personal.links.modrinth}>Modrinth <TbArrowUpRight/></Button></div>
					</div>
					<div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{moddingStats.map((stat) => <div
						key={stat.label} className="rounded-2xl border border-white/10 bg-black/15 p-4"><span
						className="text-xl">{stat.icon}</span><p
						className="mt-5 text-xl font-bold text-white">{stat.value}</p><p
						className="mt-1 text-xs leading-5 text-white/50">{stat.label}</p></div>)}</div>
				</div>
			</Card>
		</section>
	);
}