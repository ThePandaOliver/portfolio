import {projects} from "@/data/portfolio";
import Card from "@/components/card";
import {TbArrowUpRight} from "react-icons/tb";

export function ProjectsSection() {
	return (
		<section id="projects" className="mx-auto max-w-6xl px-4 py-28">
			<div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
				<div><p className="eyebrow">Selected work</p><h2 className="section-title">Things I&apos;ve
					shipped.</h2></div>
				<p className="max-w-sm text-white/55">A few examples from the intersection of software, games, and
					communities.</p>
			</div>
			<div className="grid gap-5 md:grid-cols-3">
				{projects.map((project, index) => (
					<a key={project.title} href={project.href} target="_blank" rel="noreferrer" className="group">
						<Card
							className="flex h-full w-full flex-col p-6 transition duration-300 group-hover:-translate-y-2 group-hover:border-blue-300/40 group-hover:bg-blue-400/10">
							<div className="mb-12 flex items-start justify-between"><span
								className="text-sm text-blue-200/60">0{index + 1}</span><TbArrowUpRight
								className="text-xl text-white/40 transition group-hover:text-blue-200"/></div>
							<p className="mb-2 text-xl font-bold">{project.title}</p>
							<p className="mb-7 leading-7 text-white/60">{project.description}</p>
							<div className="mt-auto flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag}
							                                                                               className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60">{tag}</span>)}</div>
						</Card>
					</a>
				))}
			</div>
		</section>
	);
}