import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "gold" | "outline" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-400 focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:opacity-60";

const sizes = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
} as const;

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-br from-saffron-500 to-maroon-700 text-white shadow-[0_12px_30px_-12px_rgba(106,29,32,0.7)] hover:shadow-[0_18px_40px_-12px_rgba(106,29,32,0.8)] hover:-translate-y-0.5",
  gold:
    "bg-gradient-to-br from-gold-400 to-gold-600 text-maroon-900 shadow-[0_12px_30px_-14px_rgba(169,132,42,0.9)] hover:-translate-y-0.5",
  outline:
    "border border-maroon-700/30 bg-white/60 text-maroon-800 backdrop-blur hover:border-maroon-700/60 hover:bg-white",
  ghost: "text-maroon-800 hover:text-saffron-600",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  external = false,
}: {
  children: ReactNode;
  href: string;
  variant?: Variant;
  size?: keyof typeof sizes;
  className?: string;
  external?: boolean;
}) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
