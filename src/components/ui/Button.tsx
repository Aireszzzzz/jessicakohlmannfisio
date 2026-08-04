import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "outline-light";
  icon?: ReactNode;
  className?: string;
  external?: boolean;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2";

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-blue text-white hover:bg-navy shadow-[0_8px_24px_-8px_rgba(23,107,156,0.5)]",
  secondary: "bg-white text-navy border border-mineral hover:border-blue hover:text-blue",
  ghost: "text-navy hover:text-blue underline-offset-4 hover:underline",
  "outline-light": "border border-white/40 text-white hover:bg-white/10",
};

export function Button({
  href,
  children,
  variant = "primary",
  icon,
  className,
  external,
}: ButtonProps) {
  const content = (
    <>
      {icon}
      {children}
    </>
  );

  if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={cn(base, variants[variant], className)}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {content}
    </Link>
  );
}
