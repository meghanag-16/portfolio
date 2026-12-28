import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "md" | "sm";
  /** File name for a download link. */
  download?: string;
  className?: string;
}

const variants = {
  primary: "bg-cyan text-ink hover:bg-[#7df7ff]",
  secondary: "border border-line-strong text-cyan hover:border-cyan",
};
const sizes = { md: "min-h-12 px-6 text-base", sm: "min-h-11 px-4 text-sm" };

export function ButtonLink({ href, children, variant = "primary", size = "md", download, className = "" }: ButtonLinkProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors ${variants[variant]} ${sizes[size]} ${className}`;

  if (download) {
    return (
      <a href={href} download={download} className={classes}>
        {children}
      </a>
    );
  }
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
