"use client"

import Carousel from "@/components/elements/carousel";
import {useState} from "react";
import {Project, projects} from "@/data/portfolio";
import Card from "@/components/elements/card";
import {cn} from "tailwind-variants";

interface ProjectEntry {
    imageSrc: string
}

export function ProjectsCarousel() {
    const [speed, setSpeed] = useState(140)

    return (
        <div className={"h-full w-full"} onMouseEnter={() => setSpeed(50)} onMouseLeave={() => setSpeed(140)}>
            <Carousel
                speed={speed}
                className="h-full [&:has(.carousel-item:hover)_.carousel-item:not(:hover)_.carousel-item-inner]:scale-90"
            >
                {
                    projects.map((project) => (
                        <CarouselProject key={project.title} {...project} />
                    ))
                }
            </Carousel>
        </div>
    )
}

function CarouselProject({title, description, href, tags, badge}: Project) {
    return (
        <div className={"carousel-item h-full p-2"}>
            <Card
                className={cn(
                    "carousel-item-inner h-full w-80 transition-transform duration-300 ease-out",
                    "overflow-hidden p-4 flex flex-col "
                )}>
                {/* Badge */}
                {
                    badge ? (
                        <div className={"mx-auto w-fit mb-2"}>
                            <Badge text={badge} className={"text-md text-indigo-100 text-shadow-md text-shadow-indigo-500/25"}/>
                        </div>
                    ) : null
                }
                {/* Title */}
                <p className={"text-center text-xl mb-2 font-bold"}>{title}</p>
                {/* Description */}
                <p className={"text-center mb-2"}>{description}</p>
                {/* Tags */}
                <div className={"flex gap-1 p-2 justify-center mt-auto"}>
                    {
                        tags.map((tag, index) => (<Badge key={index} text={tag}/>))
                    }
                </div>
            </Card>
        </div>
    );
}

function Badge({text, className}: { text: string, className?: string }) {
    return (
        <Card className={"px-2 py-0.5 rounded-full"}>
            <p className={cn(
                "text-sm font-semibold text-white/80",
                className
            )}>{text}</p>
        </Card>
    )
}