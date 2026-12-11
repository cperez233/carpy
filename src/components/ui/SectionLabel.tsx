import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

interface SectionLabelProps {
  children: ReactNode;
  className?: string;
  /** Sobre la banda oscura. */
  onDark?: boolean;
}

/**
 * Nombre de la seccion en texto plano, solo donde el titulo es un lema y no
 * dice de que trata la seccion. Sin punto, raya ni icono delante.
 */
export function SectionLabel({ children, className, onDark }: SectionLabelProps) {
  return <p className={cn("text-[1rem] font-semibold", onDark ? "text-paper/85" : "text-ink/85", className)}>{children}</p>;
}
