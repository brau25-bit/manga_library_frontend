import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "danger";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

const variantStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-[var(--color-primary)] text-[var(--color-paper-white)] border border-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] hover:border-[var(--color-primary-dark)] active:translate-y-0.5",
  secondary:
    "bg-[var(--color-dark)] text-[var(--color-paper-white)] border border-[var(--color-dark)] hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)] active:translate-y-0.5",
  outline:
    "bg-transparent text-[var(--color-foreground)] border border-[var(--color-dark)] hover:bg-[var(--color-dark)] hover:text-[var(--color-paper-white)] active:translate-y-0.5",
  danger:
    "bg-transparent text-[var(--color-error)] border border-[var(--color-error)] hover:bg-[var(--color-error)] hover:text-[var(--color-paper-white)] active:translate-y-0.5",
};

const sizeStyles: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-5 py-2.5 text-xs sm:text-sm",
  lg: "px-8 py-3.5 text-xs sm:text-sm",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2",
        "font-display font-bold uppercase tracking-widest",
        "rounded-none cursor-pointer",
        "transition-colors duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]",
        "disabled:opacity-50 disabled:pointer-events-none",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
