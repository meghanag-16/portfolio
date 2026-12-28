export type Playback = "static" | "onRequest" | "auto";

interface ExtendedNavigator extends Navigator {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
}

export function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    return context !== null;
  } catch {
    return false;
  }
}

/** Decides how the hero scene is shown on this device. */
export function choosePlayback(reducedMotion: boolean): Playback {
  const { hardwareConcurrency = 8, deviceMemory = 8, connection } = navigator as ExtendedNavigator;
  const lowPower = hardwareConcurrency <= 4 || deviceMemory <= 2 || connection?.saveData === true;
  if (reducedMotion || lowPower) return "static";

  // On touch devices and small screens the download waits for a tap, to save data and battery.
  // Creating a WebGL context is slow, so it is tested only when the visitor asks for the scene.
  if (!window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches) {
    return "WebGL2RenderingContext" in window ? "onRequest" : "static";
  }
  return hasWebGL() ? "auto" : "static";
}
