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
	const containerRef = useRef<HTMLDivElement>(null);
	const itemElementsRef = useRef(new Map<number, HTMLDivElement>());
	const measureElementsRef = useRef(new Map<number, HTMLDivElement>());
	const positionsRef = useRef<ActiveItem[]>([]);
	const nextIdRef = useRef(0);
	const nextChildIndexRef = useRef(0);
	const speedRef = useRef(speed);

	const childItems = React.Children.toArray(children);
	const [activeItems, setActiveItems] = useState<ActiveItem[]>([]);
	const [itemWidths, setItemWidths] = useState<number[]>([]);
	const [containerWidth, setContainerWidth] = useState(0);
	const shouldReduceMotion = useReducedMotion();

	speedRef.current = Math.max(0, speed);

	const addItemsUntilFilled = useCallback(() => {
		if (
			containerWidth === 0 ||
			itemWidths.length !== childItems.length ||
			itemWidths.some((width) => width === 0)
		) {
			return false;
		}

		const positions = positionsRef.current;
		let rightEdge = positions.reduce((rightmost, item) => {
			const width = itemWidths[item.childIndex] ?? 0;
			return Math.max(rightmost, item.left + width);
		}, 0);

		let didAddItems = false;

		while (rightEdge < containerWidth) {
			const childIndex = nextChildIndexRef.current % childItems.length;
			const width = itemWidths[childIndex];

			const newItem: ActiveItem = {
				id: nextIdRef.current++,
				childIndex,
				left: positions.length === 0 ? 0 : rightEdge + gap,
			};

			positions.push(newItem);
			rightEdge = newItem.left + width;
			nextChildIndexRef.current += 1;
			didAddItems = true;
		}

		return didAddItems;
	}, [childItems.length, containerWidth, gap, itemWidths]);

	useLayoutEffect(() => {
		const container = containerRef.current;

		if (!container || childItems.length === 0) {
			return;
		}

		const updateMeasurements = () => {
			setContainerWidth(container.clientWidth);

			const widths = childItems.map(
				(_, index) => measureElementsRef.current.get(index)?.offsetWidth ?? 0,
			);

			setItemWidths(widths);
		};

		const resizeObserver = new ResizeObserver(updateMeasurements);
		resizeObserver.observe(container);

		measureElementsRef.current.forEach((element) => {
			resizeObserver.observe(element);
		});

		updateMeasurements();

		return () => resizeObserver.disconnect();
	}, [children, childItems.length]);

	useEffect(() => {
		const didAddItems = addItemsUntilFilled();

		if (didAddItems) {
			setActiveItems([...positionsRef.current]);
		}
	}, [addItemsUntilFilled]);

	useEffect(() => {
		positionsRef.current = [];
		nextChildIndexRef.current = 0;
		setActiveItems([]);
	}, [children]);

	useAnimationFrame((_, delta) => {
		if (
			shouldReduceMotion ||
			speedRef.current === 0 ||
			itemWidths.length === 0
		) {
			return;
		}

		const distance = (speedRef.current * delta) / 1000;
		let didChangeItems = false;

		positionsRef.current = positionsRef.current
			.map((item) => ({
				...item,
				left: item.left - distance,
			}))
			.filter((item) => {
				const width = itemWidths[item.childIndex] ?? 0;
				const isVisible = item.left + width > 0;

				if (!isVisible) {
					itemElementsRef.current.delete(item.id);
					didChangeItems = true;
				}

				return isVisible;
			});

		for (const item of positionsRef.current) {
			const element = itemElementsRef.current.get(item.id);

			if (element) {
				element.style.transform = `translateX(${item.left}px)`;
			}
		}

		if (addItemsUntilFilled()) {
			didChangeItems = true;
		}

		if (didChangeItems) {
			setActiveItems([...positionsRef.current]);
		}
	});

	if (childItems.length === 0) {
		return null;
	}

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