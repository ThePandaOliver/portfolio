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
	const slotRefs = useRef<Map<string, HTMLDivElement>>(new Map());
	const firstCopyItemRef = useRef<HTMLDivElement | null>(null);
	const secondCopyItemRef = useRef<HTMLDivElement | null>(null);

	// One "period" is the distance from an item to its duplicate in the next
	// copy. Repeating the list enough times to overflow the container gives
	// every slot somewhere seamless to reappear once it scrolls off.
	const [repeatCount, setRepeatCount] = useState(2);
	const periodRef = useRef(0);
	const offsetRef = useRef(0);

	// Each slot tracks how many extra "laps" of the whole pool it has been
	// pushed by. A slot only gains/loses a lap once it has fully scrolled
	// outside the container - i.e. while it's invisible - so no visible
	// (and possibly hovered) item ever jumps. This replaces wrapping a single
	// shared offset, which used to move every item at once, including
	// whatever was under the cursor.
	const lapsRef = useRef<Map<string, number>>(new Map());

	const speedRef = useRef(speed);
	speedRef.current = speed;

	const prefersReducedMotion = useReducedMotion();

	// Dragging just overwrites offsetRef directly - the per-slot lap loop
	// above already reads it fresh every frame, so drag, autoplay, and the
	// seamless wrap all fall out of the same code path for free.
	const [isDragging, setIsDragging] = useState(false);
	const isDraggingRef = useRef(false);
	const dragPointerIdRef = useRef<number | null>(null);
	const dragStartXRef = useRef(0);
	const dragStartOffsetRef = useRef(0);

	const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
		if (e.pointerType === "mouse" && e.button !== 0) return;

		isDraggingRef.current = true;
		dragPointerIdRef.current = e.pointerId;
		dragStartXRef.current = e.clientX;
		dragStartOffsetRef.current = offsetRef.current;
		e.currentTarget.setPointerCapture(e.pointerId);
		setIsDragging(true);
	};

	const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
		if (!isDraggingRef.current || dragPointerIdRef.current !== e.pointerId) return;
		offsetRef.current = dragStartOffsetRef.current - (e.clientX - dragStartXRef.current);
	};

	const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
		if (dragPointerIdRef.current !== e.pointerId) return;
		isDraggingRef.current = false;
		dragPointerIdRef.current = null;
		setIsDragging(false);
	};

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
		const container = containerRef.current;
		const period = periodRef.current;
		if (!container || period === 0) return;

		if (!isDraggingRef.current && !prefersReducedMotion) {
			offsetRef.current += (speedRef.current * delta) / 1000;
		}

		const containerWidth = container.offsetWidth;
		const poolWidth = repeatCount * period;

		slotRefs.current.forEach((el, key) => {
			const naturalLeft = el.offsetLeft;
			const width = el.offsetWidth;

			let laps = lapsRef.current.get(key) ?? 0;
			let shift = -offsetRef.current + laps * poolWidth;

			// Only ever adjust a slot's lap while it sits fully outside the
			// visible container - it's invisible, so the jump is unseen.
			while (naturalLeft + width + shift < 0) {
				laps += 1;
				shift = -offsetRef.current + laps * poolWidth;
			}
			while (naturalLeft + shift > containerWidth) {
				laps -= 1;
				shift = -offsetRef.current + laps * poolWidth;
			}
			lapsRef.current.set(key, laps);

			el.style.transform = `translate3d(${shift}px, 0, 0)`;
		});
	});

	if (items.length === 0) return null;

	return (
		<div
			ref={containerRef}
			className={`overflow-hidden touch-pan-y select-none ${isDragging ? "cursor-grabbing" : "cursor-grab"} ${className}`}
			onPointerDown={handlePointerDown}
			onPointerMove={handlePointerMove}
			onPointerUp={endDrag}
			onPointerCancel={endDrag}
			onLostPointerCapture={endDrag}
			onDragStart={(e) => e.preventDefault()}
		>
			<div ref={trackRef} className="flex h-full w-max">
				{Array.from({ length: repeatCount }, (_, copyIndex) =>
					items.map((item, itemIndex) => {
						const key = `${copyIndex}-${itemIndex}`;
						const isFirstCopyFirstItem = copyIndex === 0 && itemIndex === 0;
						const isSecondCopyFirstItem = copyIndex === 1 && itemIndex === 0;
						return (
							<div
								key={key}
								ref={(el) => {
									if (el) {
										slotRefs.current.set(key, el);
									} else {
										slotRefs.current.delete(key);
										lapsRef.current.delete(key);
									}
									if (isFirstCopyFirstItem) firstCopyItemRef.current = el;
									if (isSecondCopyFirstItem) secondCopyItemRef.current = el;
								}}
								className="flex h-full shrink-0 will-change-transform"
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
