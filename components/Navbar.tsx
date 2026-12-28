"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/lib/site";
import { ButtonLink } from "./ui/ButtonLink";

interface NavbarProps {
  name: string;
  initials: string;
  items: NavItem[];
  resume?: { src: string; fileName: string };
}

export function Navbar({ name, initials, items, resume }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="glass sticky top-0 z-50 border-b border-line">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex min-h-11 items-center gap-3 font-semibold" onClick={() => setOpen(false)}>
          <span aria-hidden="true" className="grid size-9 place-items-center rounded-lg border border-line-strong font-mono text-sm text-cyan">
            {initials}
          </span>
          {name}
        </Link>

        <div className="flex items-center gap-2 lg:gap-5">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {items.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/#${item.id}`}
                    className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-soft transition-colors hover:text-cyan"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {resume ? (
            <ButtonLink href={resume.src} download={resume.fileName} size="sm">
              Resume
            </ButtonLink>
          ) : null}
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex min-h-11 items-center rounded-xl border border-line-strong px-4 text-sm font-semibold text-cyan lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="border-t border-line lg:hidden">
        <ul className="container-page grid grid-cols-2 gap-x-4 py-3">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={`/#${item.id}`}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center font-medium text-text hover:text-cyan"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
