import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "outline" | "outline-light" | "whatsapp";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-white hover:bg-accent-700 shadow-sm shadow-accent/20",
  secondary: "bg-navy text-white hover:bg-deep",
  outline: "border border-navy/20 text-navy hover:border-navy hover:bg-navy hover:text-white",
  "outline-light": "border border-white/30 text-white hover:border-white hover:bg-white hover:text-navy",
  whatsapp: "bg-[#128C4A] text-white hover:bg-[#0E703B]",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors duration-200",
    variants[variant],
    sizes[size],
    className,
  );
}

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
  /** Opens in a new tab with safe rel attributes. Use for external sites. */
  external?: boolean;
  "aria-label"?: string;
};

export function ButtonLink({ href, variant, size, className, children, external, ...rest }: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);
  const isNonRoute = /^(https?:|tel:|mailto:)/.test(href);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (isNonRoute) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
