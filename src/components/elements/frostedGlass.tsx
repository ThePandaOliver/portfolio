import {ReactNode} from "react";
import {cn} from "@/lib/utils";

export function FrostedGlass({ children, className }: { children?: ReactNode, className?: string }) {
	return (
		<div
			className={cn(
				"bg-white/20 rounded-2xl shadow-lg shadow-black/10 backdrop-blur-sm border border-white/30 inset-0",
				className,
			)}
		>
			{children}
		</div>
	)
}