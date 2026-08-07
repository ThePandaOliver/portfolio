import {TbArrowUpRight, TbCode, TbHeartHandshake} from "react-icons/tb";
import Card from "@/components/card";
import {partnership, personal} from "@/data/portfolio";

export function PartnershipSection() {
	return (
		<section id="partnership" className="mx-auto grid max-w-6xl gap-5 px-4 py-28 md:grid-cols-2">
			<Card className="w-full p-7"><TbHeartHandshake className="mb-12 text-3xl text-blue-300"/><p
				className="eyebrow">Partnership</p><h2 className="mt-3 text-3xl font-bold">{partnership.company}</h2><p
				className="mt-4 leading-7 text-white/60">{partnership.description}</p><a href={partnership.companyUrl}
			                                                                             target="_blank"
			                                                                             rel="noreferrer"
			                                                                             className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-200 hover:text-white">Visit {partnership.company}
				<TbArrowUpRight/></a></Card>
			<Card className="w-full bg-blue-400/10 p-7"><TbCode className="mb-12 text-3xl text-blue-300"/><p
				className="eyebrow">The approach</p><h2 className="mt-3 text-3xl font-bold">Curious by default.</h2><p
				className="mt-4 leading-7 text-white/60">{personal.bio[1]}</p></Card>
		</section>
	);
}