import {ReactNode} from "react";
import {cn} from "tailwind-variants";

export default function Card({ children, className }: { children?: ReactNode, className?: string }) {
  return (
    <div className={cn(
      "relative isolate w-fit h-fit rounded-2xl border border-white/20 overflow-hidden",
      "before:absolute before:inset-0 before:-z-10 before:bg-black/10 before:backdrop-blur-xl",
      className
    )}>
      {children}
    </div>
  );
}