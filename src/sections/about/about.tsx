import {personal, skillCategories} from "@/data/portfolio";
import {TbBriefcase2, TbMapPin} from "react-icons/tb";
import Card from "@/components/card";

export function AboutSection() {
	return (
		<section id="skills" className="mx-auto grid max-w-6xl gap-10 px-4 py-28 lg:grid-cols-[0.9fr_1.1fr]">
			<div className="max-w-xl">
				<p className="eyebrow">A little context</p>
				<h2 className="section-title">From game worlds to useful software.</h2>
				<p className="mt-6 text-lg leading-8 text-white/65">{personal.bio[0]}</p>
				<div className="mt-8 flex flex-wrap gap-3 text-sm text-white/70">
					<span
						className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2"><TbMapPin/> {personal.location}</span>
					<span
						className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2"><TbBriefcase2/> Open to building</span>
				</div>
			</div>
			<div className="grid gap-4 sm:grid-cols-3">
				{skillCategories.map((category) => (
					<Card key={category.name} className="w-full p-5">
						<div className="mb-5 flex items-center gap-3"><span className="text-2xl">{category.icon}</span>
							<h3 className="font-bold">{category.name}</h3></div>
						<div className="flex flex-wrap gap-2">{category.skills.map((skill) => <span key={skill}
						                                                                            className="rounded-md bg-blue-400/10 px-2 py-1 text-xs text-blue-100/75">{skill}</span>)}</div>
					</Card>
				))}
			</div>
		</section>
	);
}