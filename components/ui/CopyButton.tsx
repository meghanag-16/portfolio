"use client";

import { useEffect, useState } from "react";

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2500);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={label}
        className="inline-flex min-h-11 min-w-20 items-center justify-center rounded-lg border border-line-strong px-4 text-sm font-semibold text-cyan transition-colors hover:border-cyan"
      >
        {status === "copied" ? "Copied" : "Copy"}
      </button>
      <span role="status" className={status === "failed" ? "text-sm text-soft" : "sr-only"}>
        {status === "copied" ? "Copied to the clipboard" : status === "failed" ? "Could not copy. Select the text instead." : ""}
      </span>
    </>
  );
}
