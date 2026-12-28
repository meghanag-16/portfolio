import type { ReactNode } from "react";

interface TextLinkProps {
  href: string;
  children: ReactNode;
  /** Extra words for screen readers, so that repeated links differ. */
  context?: string;
  className?: string;
}

export function TextLink({ href, children, context, className = "" }: TextLinkProps) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-11 items-center font-semibold text-cyan underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current ${className}`}
    >
      {children}
      {context ? <span className="sr-only">&nbsp;{context}</span> : null}
      {external ? <span className="sr-only">&nbsp;(opens in a new tab)</span> : null}
    </a>
  );
}
