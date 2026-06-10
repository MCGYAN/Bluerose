import { cn } from "@/lib/utils";

interface HorizontalScrollRowProps {
  children: React.ReactNode;
  className?: string;
}

export function HorizontalScrollRow({ children, className }: HorizontalScrollRowProps) {
  return (
    <div className={cn("mobile-scroll-row", className)}>{children}</div>
  );
}

interface ScrollItemProps {
  children: React.ReactNode;
  className?: string;
  width?: "sm" | "md" | "lg";
}

const scrollWidths = {
  sm: "w-[68vw] max-w-[240px]",
  md: "w-[72vw] max-w-[280px]",
  lg: "w-[85vw] max-w-[320px]",
};

export function ScrollItem({
  children,
  className,
  width = "md",
}: ScrollItemProps) {
  return (
    <div className={cn("snap-start shrink-0", scrollWidths[width], className)}>
      {children}
    </div>
  );
}
