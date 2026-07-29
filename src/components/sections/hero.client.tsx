"use client"

import Carousel from "@/components/elements/carousel";
import {useState} from "react";
import Card from "@/components/elements/card";
import Button from "@/components/elements/button";

export function ProjectsCarousel() {
	const [speed, setSpeed] = useState(140)

	return (
		<div className={"h-full w-full"} onMouseEnter={() => setSpeed(50)} onMouseLeave={() => setSpeed(140)}>
			<Carousel
				speed={speed}
				className="h-full [&:has(.carousel-item:hover)_.carousel-item:not(:hover)_.carousel-item-inner]:scale-90"
			>
				<CarouselItem/>
				<CarouselItem/>
				<CarouselItem/>
			</Carousel>
		</div>
	)
}

function CarouselItem() {
	return (
		<div className={"carousel-item h-full px-2"}>
			<div className={"carousel-item-inner h-full min-w-60 bg-white rounded-lg transition-transform duration-300 ease-out"}>
			</div>
		</div>
	)
}