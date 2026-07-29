"use client"

import Carousel from "@/components/elements/carousel";
import {useEffect, useState} from "react";
import Card from "@/components/elements/card";
import Button from "@/components/elements/button";

interface ProjectEntry {
	imageSrc: string
}

export function ProjectsCarousel() {
	const [speed, setSpeed] = useState(140)
	const [projects, setProjects] = useState<ProjectEntry[]>([])

	useEffect(() => {
		const getProjects = async () => {
			const response = await fetch("/projects/list.json")
			const projects = await response.json() as string[]
			setProjects(projects.map((project) => ({
				imageSrc: `/projects/${project}/banner.png`
			})))
		}
		getProjects()
	}, [])

	return (
		<div className={"h-full w-full"} onMouseEnter={() => setSpeed(50)} onMouseLeave={() => setSpeed(140)}>
			<Carousel
				speed={speed}
				className="h-full [&:has(.carousel-item:hover)_.carousel-item:not(:hover)_.carousel-item-inner]:scale-90"
			>
				{
					projects.map((project) => (
						<CarouselItem key={project.imageSrc} imageSrc={project.imageSrc}/>
					))
				}
			</Carousel>
		</div>
	)
}

interface CarouselItemProps {
	imageSrc: string
}

function CarouselItem({imageSrc}: CarouselItemProps) {
	return (
		<div className={"carousel-item h-full px-2"}>
			<div className={"carousel-item-inner h-full w-90 bg-black/30 rounded-lg transition-transform duration-300 ease-out overflow-hidden"}>
				<img src={imageSrc} alt={"Project"} className={"block h-full w-full object-cover"}/>
			</div>
		</div>
	)
}