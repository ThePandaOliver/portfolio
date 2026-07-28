"use client"

import Carousel, {CarouselItem} from "@/components/elements/carousel";
import {useState} from "react";

export function ProjectsCarousel() {
	const [speed, setSpeed] = useState(140)

	return (
		<div className={"h-full w-full"} onMouseEnter={() => setSpeed(100)} onMouseLeave={() => setSpeed(140)}>
			<Carousel speed={speed} gap={16} className="h-full">
				<CarouselItem className="w-72 bg-gray-200">Hello</CarouselItem>
				<CarouselItem className="w-96 bg-gray-300">World</CarouselItem>
				<CarouselItem className="w-64 bg-gray-400">Nice weather</CarouselItem>
			</Carousel>
		</div>
	)
}