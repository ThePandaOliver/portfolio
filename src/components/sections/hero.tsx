import {personal} from "@/data/portfolio";
import Button from "@/components/elements/button";
import {TbArrowNarrowRight, TbBrandGithub, TbCode, TbCodeblock} from "react-icons/tb";
import Card from "@/components/elements/card";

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
						<h1 className={"text-4xl font-extrabold mb-2 w-fit text-transparent bg-clip-text bg-linear-120 from-indigo-200 via-indigo-400 to-indigo-600"}>{personal.name}</h1>
						<h2 className={"text-2xl font-bold mb-4"}>{personal.title}</h2>
						<h3 className={"text-xl font-bold mb-2"}>{personal.tagline}</h3>
					</div>
				</div>

				{/* Bio */}
				<Card className={"p-4"}>
					<p className={"text-xl max-w-200"}>
						{
							personal.bio.map((item, index) => <span key={index} className={"inline-block mb-1"}>{item}</span>)
						}
					</p>
				</Card>
			</div>

			{/* Project Carousel */}
			<Card className={"w-full h-40"}>

			</Card>

			<div className={"relative"}>
				<p className={"text-xl"}>Test text just to see how the frosted glass reacts</p>
				<div className={"relative -top-10 left-10 w-full h-full"}>
					<Card className={"w-full h-40"}>

					</Card>
				</div>
			</div>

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
