"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { MediaAsset } from "@/data/portfolioData";
import { isPdf } from "@/lib/site";

interface MediaGalleryProps {
  items: MediaAsset[];
  /** Name of the set, read out by screen readers. */
  label: string;
  /** "thumbs": small row. "wide": first picture large. "single": tall pictures, one below the other. */
  layout?: "thumbs" | "wide" | "single";
  /** Shows only the first picture. The others are reached in the viewer. */
  collapsed?: boolean;
}

const listClasses = {
  thumbs: "flex flex-wrap gap-4",
  wide: "grid gap-6 sm:grid-cols-6",
  single: "grid gap-6",
};

const sizes = {
  thumbs: "240px",
  wide: "(min-width: 1280px) 1160px, 100vw",
  single: "(min-width: 640px) 448px, 100vw",
};

/** A set of pictures or PDFs. Each one opens in a full-screen viewer. */
export function MediaGallery({ items, label, layout = "thumbs", collapsed = false }: MediaGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  if (items.length === 0) return null;
  // Below a large first picture, the others share rows of three when that leaves no gap, or of two.
  const wideSpan = (items.length - 1) % 3 === 0 ? "sm:col-span-2" : "sm:col-span-3";

  return (
    <>
      <ul aria-label={label} className={listClasses[layout]}>
        {(collapsed ? items.slice(0, 1) : items).map((item, index) => {
          const large = layout === "wide" && index === 0;
          return (
            <li
              key={item.src}
              className={large ? "sm:col-span-6" : layout === "wide" ? wideSpan : layout === "thumbs" ? "w-full xs:w-56" : undefined}
            >
              <button type="button" onClick={() => setOpenIndex(index)} className="group block w-full text-left">
                <span
                  style={layout === "wide" ? { aspectRatio: item.ratio ?? 16 / 10 } : undefined}
                  className={`relative block overflow-hidden rounded-xl border border-line bg-card transition-colors group-hover:border-cyan ${
                    layout === "single" ? "aspect-[4/5]" : layout === "thumbs" ? "aspect-[16/10]" : ""
                  }`}
                >
                  {isPdf(item.src) ? (
                    <span className="absolute inset-0 grid place-items-center font-mono text-sm text-soft">PDF</span>
                  ) : (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes={large ? sizes.wide : layout === "wide" ? "(min-width: 640px) 50vw, 100vw" : sizes[layout]}
                      className={layout === "thumbs" ? "object-cover object-top" : "object-contain"}
                    />
                  )}
                </span>
                <span className="mt-2 block text-sm text-soft">
                  {collapsed && items.length > 1 ? `${items.length} certificates` : (item.caption ?? (isPdf(item.src) ? item.alt : null))}
                  <span className="sr-only"> Open full screen</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {openIndex === null ? null : (
        <Viewer items={items} label={label} index={openIndex} onChange={setOpenIndex} onClose={() => setOpenIndex(null)} />
      )}
    </>
  );
}

interface ViewerProps {
  items: MediaAsset[];
  label: string;
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

const viewerButton =
  "inline-flex min-h-11 items-center rounded-lg border border-line-strong bg-card px-4 text-sm font-semibold text-cyan hover:border-cyan";

/** Built on <dialog>, which keeps focus inside, closes on Escape and returns focus afterwards. */
function Viewer({ items, label, index, onChange, onClose }: ViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const item = items[index];
  const count = items.length;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const opener = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, []);

  if (!item) return null;
  const step = (offset: number) => onChange((index + offset + count) % count);

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      className="viewer bg-transparent text-text"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (count < 2) return;
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
    >
      <div className="flex h-full flex-col gap-3 p-3 sm:p-5">
        <div className="flex items-center justify-between gap-4">
          <p aria-live="polite" className="font-mono text-sm text-soft">
            {count > 1 ? `${index + 1} of ${count}` : null}
          </p>
          <button type="button" onClick={onClose} className={viewerButton}>
            Close
          </button>
        </div>
        <div
          className="relative min-h-0 flex-1"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          {isPdf(item.src) ? (
            <iframe key={item.src} src={item.src} title={item.alt} className="h-full w-full rounded-lg bg-white" />
          ) : (
            <Image
              key={item.src}
              src={item.src}
              alt={item.alt}
              fill
              sizes="100vw"
              className="pointer-events-none object-contain"
            />
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="max-w-prose text-sm text-soft">{item.caption ?? item.alt}</p>
          <div className="flex gap-2">
            {isPdf(item.src) ? (
              <a href={item.src} target="_blank" rel="noopener noreferrer" className={viewerButton}>
                Open PDF
              </a>
            ) : null}
            {count > 1 ? (
              <>
                <button type="button" onClick={() => step(-1)} className={viewerButton}>
                  Previous
                </button>
                <button type="button" onClick={() => step(1)} className={viewerButton}>
                  Next
                </button>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </dialog>
  );
}
