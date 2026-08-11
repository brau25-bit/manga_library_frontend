import { cn } from "@/lib/utils";

type TagVariant = "reading" | "completed" | "new" | "downloading" | "default";

interface TagProps {
  variant?: TagVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<TagVariant, string> = {
  reading:
    "text-[var(--color-paper-white)] bg-[var(--color-primary)] border-[var(--color-primary)]",
  completed:
    "text-[var(--color-paper-white)] bg-[var(--color-dark)] border-[var(--color-dark)]",
  new: "text-[var(--color-primary)] bg-[var(--color-surface)] border-[var(--color-primary)]",
  downloading:
    "text-[var(--color-warning)] bg-[var(--color-surface)] border-[var(--color-warning)]",
  default:
    "text-[var(--color-muted)] bg-[var(--color-surface)] border-[var(--color-border)]",
};

export function Tag({ variant = "default", children, className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center",
        "font-mono text-[0.6rem] font-bold uppercase tracking-[0.12em]",
        "px-2 py-0.5 rounded-none border",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
