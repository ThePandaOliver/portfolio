import React from "react";
import {tv, VariantProps} from "tailwind-variants";
import Card from "@/components/elements/card";
import {cn} from "@/lib/utils";

const button = tv({
	base: "px-4 py-2 inline-flex items-center gap-2 cursor-pointer hover:-translate-y-1 transition-transform",
	variants: {
		color: {
			primary: "bg-blue-400/80 border-blue-300/50 shadow-blue-700/25",
		}
	}
})

type ButtonVariants = VariantProps<typeof button>;

interface ButtonProps extends ButtonVariants {
	children?: React.ReactNode;
	className?: string;
	href?: string;
}

export default function Button({children, className, href, ...props}: ButtonProps) {
	return (
		<a href={href}>
			<Card className={cn(
				button(props),
				className
			)}>
				{children}
			</Card>
		</a>
	)
}