"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import { useAnimationFrame, useReducedMotion } from "motion/react";

interface CarouselProps {
	children: React.ReactNode;
	className?: string;
	/** Pixels per second. 0 pauses, negative reverses direction. Can change at any time. */
	speed?: number;
}

export default function Carousel({
	children,
	className = "",
	speed = 80,
}: CarouselProps) {
	const items = React.Children.toArray(children);

	const containerRef = useRef<HTMLDivElement>(null);
	const trackRef = useRef<HTMLDivElement>(null);
	const firstCopyItemRef = useRef<HTMLDivElement>(null);
	const secondCopyItemRef = useRef<HTMLDivElement>(null);

	// One "period" is the distance from an item to its duplicate in the next
	// copy. Repeating the list enough times to overflow the container, then
	// looping the scroll offset by exactly one period, makes the wrap seamless
	// no matter how many items there are or how wide they render.
	const [repeatCount, setRepeatCount] = useState(2);
	const periodRef = useRef(0);
	const offsetRef = useRef(0);

	const speedRef = useRef(speed);
	speedRef.current = speed;

	const prefersReducedMotion = useReducedMotion();

	useLayoutEffect(() => {
		const container = containerRef.current;
		const firstItem = firstCopyItemRef.current;
		const secondItem = secondCopyItemRef.current;
		if (!container || !firstItem || !secondItem || items.length === 0) return;

		const recompute = () => {
			const period = secondItem.offsetLeft - firstItem.offsetLeft;
			if (period <= 0) return;
			periodRef.current = period;

			const containerWidth = container.offsetWidth;
			const needed = Math.max(2, Math.ceil(containerWidth / period) + 1);
			setRepeatCount((current) => (current === needed ? current : needed));
		};

		recompute();

		const observer = new ResizeObserver(recompute);
		observer.observe(container);
		observer.observe(firstItem);
		return () => observer.disconnect();
	}, [items.length, repeatCount]);

	useAnimationFrame((_, delta) => {
		const track = trackRef.current;
		const period = periodRef.current;
		if (!track || period === 0 || prefersReducedMotion) return;

		offsetRef.current -= (speedRef.current * delta) / 1000;
		offsetRef.current = ((offsetRef.current % period) + period) % period;

		track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
	});

	if (items.length === 0) return null;

	return (
		<div ref={containerRef} className={`overflow-hidden ${className}`}>
			<div ref={trackRef} className="flex h-full w-max will-change-transform">
				{Array.from({ length: repeatCount }, (_, copyIndex) =>
					items.map((item, itemIndex) => {
						const isFirstCopyFirstItem = copyIndex === 0 && itemIndex === 0;
						const isSecondCopyFirstItem = copyIndex === 1 && itemIndex === 0;
						return (
							<div
								key={`${copyIndex}-${itemIndex}`}
								ref={
									isFirstCopyFirstItem
										? firstCopyItemRef
										: isSecondCopyFirstItem
											? secondCopyItemRef
											: undefined
								}
								className="flex h-full shrink-0"
								aria-hidden={copyIndex > 0}
							>
								{item}
							</div>
						);
					}),
				)}
			</div>
		</div>
	);
}