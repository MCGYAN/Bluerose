import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
}

export function SectionHeader({
  label,
  title,
  subtitle,
  align = "left",
  className,
  titleClassName,
}: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "home-section-header",
        centered && "text-center",
        className
      )}
    >
      {label && (
        <p className={cn("section-label", centered && "mx-auto w-fit")}>
          {label}
        </p>
      )}
      <h2 className={cn("section-title", centered && "mx-auto", titleClassName)}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn("section-subtitle", centered && "mx-auto")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
