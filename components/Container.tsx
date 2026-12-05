import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  padding?: "none" | "sm" | "md" | "lg" | "xl" | "full";
}

export function Container({
  children,
  className,
  size = "full",
  padding = "none",
}: ContainerProps) {
  const sizeClasses = {
    sm: "max-w-3xl",
    md: "max-w-5xl",
    lg: "max-w-7xl",
    xl: "max-w-[88rem]",
    full: "max-w-full",
  };

  const paddingClasses = {
    none: "px-0",
    sm: "px-4",
    md: "px-4 sm:px-6 lg:px-8",
    lg: "px-6 sm:px-8 lg:px-12",
    xl: "px-8 sm:px-12 lg:px-16",
    full: "px-0",
  };

  return (
    <div
      className={cn(
        "mx-auto max-w-full",
        sizeClasses[size],
        paddingClasses[padding],
        className,
      )}
    >
      {children}
    </div>
  );
}

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  ariaLabel?: string;
  paddingY?: "none" | "sm" | "md" | "lg" | "xl" | "2xl";
  background?: "none" | "muted" | "gradient" | "gradient-premium";
}

export function Section({
  children,
  className,
  id,
  ariaLabel,
  paddingY = "xl",
  background = "none",
}: SectionProps) {
  const paddingYClasses = {
    none: "py-0",
    sm: "py-8",
    md: "py-12 lg:py-16",
    lg: "py-16 lg:py-24",
    xl: "py-20 lg:py-32",
    "2xl": "py-24 lg:py-40",
  };

  const backgroundClasses = {
    none: "",
    muted: "bg-muted/50",
    gradient:
      "relative before:absolute before:inset-0 before:-z-10 before:bg-gradient-to-br before:from-primary/5 before:via-transparent before:to-accent/5",
    "gradient-premium":
      "relative before:absolute before:inset-0 before:-z-10 before:bg-gradient-to-br before:from-primary/10 before:via-transparent before:to-accent/10",
  };

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn(
        "max-w-full px-25",
        paddingYClasses[paddingY],
        backgroundClasses[background],
        className,
      )}
    >
      {children}
    </section>
  );
}
