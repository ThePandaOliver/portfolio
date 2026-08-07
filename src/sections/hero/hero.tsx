import {personal} from "@/data/portfolio";
import Button from "@/components/button";
import {TbArrowNarrowRight, TbBrandGithub, TbCode} from "react-icons/tb";
import Card from "@/components/card";
import {ProjectsCarousel} from "@/sections/hero/hero.client";
import {cn} from "tailwind-variants";

export default function HeroSection() {
	return (
		<div id="hero" className={"container mx-auto flex min-h-screen flex-col justify-center gap-12 px-4 py-28 lg:gap-20"}>

			<div className={"grid gap-10 lg:grid-cols-[50%_30%] lg:items-center lg:justify-between"}>
				{/* Profile */}
				<div className={"flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left"}>
					{/* Profile Image */}
					<div className={"grid size-40 shrink-0 place-items-center rounded-full bg-linear-to-br from-blue-300 to-indigo-700 text-5xl font-black text-white shadow-2xl shadow-blue-500/30 sm:size-52"}>
						OF
					</div>

					{/* Profile Info */}
					<div>
						<h1 className={cn(
							"mb-2 w-fit bg-clip-text text-4xl font-extrabold text-transparent",
							"bg-linear-120 from-indigo-200 via-indigo-400 to-indigo-600"
							)}>{personal.name}</h1>
						<h2 className={"mb-4 text-2xl font-bold"}>{personal.title}</h2>
						<h3 className={"text-xl font-bold mb-2"}>{personal.tagline}</h3>
					</div>
				</div>

				{/* Bio */}
				<Card className={"w-full p-5 lg:w-fit"}>
					<p className={"flex max-w-200 flex-col gap-2 text-center text-lg leading-7 sm:text-xl"}>
						{
							personal.bio.map((item, index) => <span key={index} className={"inline-block"}>{item}</span>)
						}
					</p>
				</Card>
			</div>

			{/* Project Carousel */}
			<Card className={"w-full"}>
				<ProjectsCarousel />
			</Card>

			{/* Bottom content */}
			<div>
				<div className={"flex gap-8 justify-center"}>
					<Button color={"primary"} href={personal.links.github}><TbBrandGithub/> Github Profile</Button>
					<Button href="#projects"><TbCode/> View my work</Button>
					<Button href="#contact">Let&apos;s connect <TbArrowNarrowRight/></Button>
				</div>
			</div>

		</div>
	)
}
