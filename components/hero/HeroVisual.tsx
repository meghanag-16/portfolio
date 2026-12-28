"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import posterImage from "@/public/images/hero/hero-static.webp";
import { choosePlayback, hasWebGL, type Playback } from "@/lib/deviceProfile";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const DESCRIPTION =
  "Illustration: loose data points gather into a glowing network of connected nodes, which turns into a floating software interface with charts.";

const controlButton =
  "glass inline-flex min-h-11 items-center rounded-xl border border-line-strong px-4 text-sm font-semibold text-cyan transition-colors hover:border-cyan";

/** If WebGL fails for any reason, the static picture simply stays in place. */
class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * The static picture is part of the page from the start. The 3D scene is a separate download that
 * starts only when the page is idle and the hero is on screen ("auto"), or after a tap ("onRequest",
 * phones and tablets). With reduced motion or on a low-power device only the picture is shown.
 */
export function HeroVisual() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [playback, setPlayback] = useState<Playback>("static");
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const frame = frameRef.current;
    if (!frame) return;

    const applyProfile = () => {
      const next = choosePlayback(motionQuery.matches);
      setPlayback(next);
      if (next === "static") {
        setMounted(false);
        setReady(false);
      }
    };
    const start = window.setTimeout(applyProfile, 0);
    motionQuery.addEventListener("change", applyProfile);

    let intersecting = false;
    const update = () => setInView(intersecting && document.visibilityState === "visible");
    const observer = new IntersectionObserver(([entry]) => {
      intersecting = entry?.isIntersecting ?? false;
      update();
    });
    observer.observe(frame);
    document.addEventListener("visibilitychange", update);

    return () => {
      window.clearTimeout(start);
      motionQuery.removeEventListener("change", applyProfile);
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    if (playback !== "auto" || !inView || mounted) return;
    let idleId = 0;
    let timerId = 0;
    const mount = () => setMounted(true);
    const whenIdle = () => {
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(mount, { timeout: 3000 });
      else timerId = globalThis.setTimeout(mount, 600) as unknown as number;
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
    return () => {
      window.removeEventListener("load", whenIdle);
      if (idleId) window.cancelIdleCallback(idleId);
      if (timerId) globalThis.clearTimeout(timerId);
    };
  }, [playback, inView, mounted]);

  const handleReady = useCallback(() => setReady(true), []);
  const handleError = useCallback(() => {
    setPlayback("static");
    setMounted(false);
    setReady(false);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[30rem] lg:max-w-[42rem]">
      <div ref={frameRef} role="img" aria-label={DESCRIPTION} className="relative aspect-square w-full lg:scale-[1.06]">
        <Image
          src={posterImage}
          alt=""
          fill
          sizes="(min-width: 1024px) 640px, (min-width: 480px) 480px, 100vw"
          className={`object-contain transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}
        />
        {mounted ? (
          <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
            <SceneBoundary onError={handleError}>
              <HeroScene running={inView && !paused} onReady={handleReady} onLost={handleError} />
            </SceneBoundary>
          </div>
        ) : null}
      </div>
      <div className="absolute right-0 bottom-0 flex min-h-11 justify-end">
        {playback === "onRequest" && !mounted ? (
          <button type="button" className={controlButton} onClick={() => (hasWebGL() ? setMounted(true) : setPlayback("static"))}>
            Play in 3D
          </button>
        ) : null}
        {ready ? (
          <button type="button" className={controlButton} onClick={() => setPaused((value) => !value)}>
            {paused ? "Play animation" : "Pause animation"}
          </button>
        ) : null}
      </div>
    </div>
  );
}
