import {personal} from "@/data/portfolio";
import Button from "@/components/elements/button";
import {TbArrowNarrowRight, TbBrandGithub, TbCode} from "react-icons/tb";
import Card from "@/components/elements/card";
import {ProjectsCarousel} from "@/components/sections/hero.client";
import {cn} from "tailwind-variants";

export default function HeroSection() {
	return (
		<div className={"container mx-auto h-screen flex flex-col justify-center gap-20"}>

			<div className={"grid grid-cols-[50%_30%] gap-10 items-center justify-between"}>
				{/* Profile */}
				<div className={"flex gap-10 items-center"}>
					{/* Profile Image */}
					<div className={"rounded-full size-60 aspect-square bg-gray-200"}>

					</div>

					{/* Profile Info */}
					<div>
						<h1 className={cn(
							"text-4xl font-extrabold mb-2 w-fit text-transparent bg-clip-text",
							"bg-linear-120 from-indigo-200 via-indigo-400 to-indigo-600"
							)}>{personal.name}</h1>
						<h2 className={"text-2xl font-bold mb-4"}>{personal.title}</h2>
						<h3 className={"text-xl font-bold mb-2"}>{personal.tagline}</h3>
					</div>
				</div>

				{/* Bio */}
				<Card className={"p-4"}>
					<p className={"text-xl max-w-200 flex flex-col gap-2 text-center"}>
						{
							personal.bio.map((item, index) => <span key={index} className={"inline-block"}>{item}</span>)
						}
					</p>
				</Card>
			</div>

			{/* Project Carousel */}
			<Card className={"w-full h-40"}>
				<ProjectsCarousel />
			</Card>

			{/* Bottom content */}
			<div>
				<div className={"flex gap-8 justify-center"}>
					<Button color={"primary"}><TbBrandGithub/> Github Profile</Button>
					<Button><TbCode/> Codebase</Button>
					<Button>View Projects <TbArrowNarrowRight/></Button>
				</div>
			</div>

		</div>
	)
}