import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "outlineLight" | "white" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  fullWidthMobile?: boolean;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  href,
  fullWidthMobile = false,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-body font-semibold rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-primary/25 focus:ring-offset-2 disabled:opacity-50 min-h-[44px] active:scale-[0.98]";

  const variants = {
    primary: "bg-primary text-white hover:bg-primary-dark active:bg-primary-dark border border-primary",
    secondary: "bg-secondary text-white hover:bg-secondary/90 border border-secondary",
    outline:
      "border border-primary text-primary bg-white hover:bg-primary hover:text-white active:bg-primary active:text-white",
    outlineLight:
      "border-2 border-white text-white bg-transparent hover:bg-white hover:text-primary",
    white:
      "bg-white !text-primary border border-white hover:bg-white/90 hover:!text-primary",
    ghost: "text-primary hover:bg-primary/5 active:bg-primary/10",
  };

  const sizes = {
    sm: "px-4 py-2.5 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-3.5 text-base",
  };

  const classes = cn(
    baseStyles,
    variants[variant],
    sizes[size],
    fullWidthMobile && "w-full sm:w-auto",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
