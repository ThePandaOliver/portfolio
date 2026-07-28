import {ReactNode} from "react";
import {cn} from "@/lib/utils";

export default function Card({ children, className }: { children?: ReactNode, className?: string }) {
  return (
    <div className={cn(
      "w-fit h-fit bg-black/10 rounded-2xl border border-white/20 backdrop-blur-xl overflow-hidden",
      className
    )}>
      {children}
    </div>
  );
}