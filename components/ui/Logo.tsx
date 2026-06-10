import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  imageClassName?: string;
}

const sizes = {
  sm: { width: 48, height: 48, className: "h-10 w-10" },
  md: { width: 64, height: 64, className: "h-14 w-14" },
  lg: { width: 88, height: 88, className: "h-20 w-20" },
};

export function Logo({ href = "/", size = "md", className, imageClassName }: LogoProps) {
  const { width, height, className: sizeClass } = sizes[size];

  const image = (
    <Image
      src="/logo.png"
      alt="BlueRose Limited"
      width={width}
      height={height}
      className={cn("object-contain", sizeClass, imageClassName)}
      priority
    />
  );

  if (href) {
    return (
      <Link
        href={href}
        className={cn("inline-flex shrink-0", className)}
        aria-label="BlueRose Limited — Home"
      >
        {image}
      </Link>
    );
  }

  return <span className={cn("inline-flex shrink-0", className)}>{image}</span>;
}
