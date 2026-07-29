"use client"

import Carousel from "@/components/elements/carousel";
import {useState} from "react";
import Card from "@/components/elements/card";
import Button from "@/components/elements/button";

export function ProjectsCarousel() {
	const [speed, setSpeed] = useState(140)

	return (
		<div className={"h-full w-full"} onMouseEnter={() => setSpeed(50)} onMouseLeave={() => setSpeed(140)}>
			<Carousel speed={speed} className="h-full">
				<CarouselItem/>
				<CarouselItem/>
				<CarouselItem/>
			</Carousel>
		</div>
	)
}

function CarouselItem() {
	return (
		<div className={"h-full min-w-60 mx-2 bg-white rounded-lg"}>
		</div>
	)
}