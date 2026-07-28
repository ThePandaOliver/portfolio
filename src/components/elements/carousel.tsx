"use client";

import React, {
	useCallback,
	useEffect,
	useLayoutEffect,
	useRef,
	useState,
} from "react";
import { useAnimationFrame, useReducedMotion } from "motion/react";

interface CarouselProps {
	children: React.ReactNode;
	className?: string;
	speed?: number;
	gap?: number;
}

interface ActiveItem {
	id: number;
	childIndex: number;
	left: number;
}

export default function Carousel({
																	 children,
																	 className = "",
																	 speed = 80,
																	 gap = 16,
																 }: CarouselProps) {
	return (
		<div
			ref={containerRef}
			className={`relative overflow-hidden ${className}`}
			aria-label="Scrolling carousel"
		>
			<div className="pointer-events-none absolute invisible -z-10">
				{childItems.map((item, index) => (
					<div
						key={index}
						ref={(element) => {
							if (element) {
								measureElementsRef.current.set(index, element);
							}
						}}
						className="inline-block"
					>
						{item}
					</div>
				))}
			</div>

			<div className="relative h-full min-h-inherit">
				{activeItems.map((item) => (
					<div
						key={item.id}
						ref={(element) => {
							if (element) {
								itemElementsRef.current.set(item.id, element);
								element.style.transform = `translateX(${item.left}px)`;
							}
						}}
						className="absolute top-0 left-0 h-full shrink-0"
					>
						{childItems[item.childIndex]}
					</div>
				))}
			</div>
		</div>
	);
}

export function CarouselItem({
															 children,
															 className = "",
														 }: {
	children: React.ReactNode;
	className?: string;
}) {
	return <div className={`h-full shrink-0 ${className}`}>{children}</div>;
}