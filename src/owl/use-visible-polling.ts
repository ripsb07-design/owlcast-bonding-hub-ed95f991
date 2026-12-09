import { useEffect, useRef } from "react";

/** Calls `callback` every `intervalMs` while the tab is visible, never overlapping runs. */
export function useVisiblePolling(callback: () => Promise<void> | void, intervalMs: number, enabled = true) {
  const ref = useRef(callback);
  ref.current = callback;
  useEffect(() => {
    if (!enabled) return;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let stopped = false;
    let running = false;
    let queued = false;
    const visible = () => typeof document === "undefined" || !document.hidden;
    const schedule = () => {
      if (stopped || !visible()) return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(run, intervalMs);
    };
    const run = async () => {
      if (stopped || !visible()) return;
      if (running) {
        queued = true;
        return;
      }
      queued = false;
      running = true;
      try {
        await ref.current();
      } finally {
        running = false;
        if (!stopped) {
          if (queued && visible()) {
            queued = false;
            run();
          } else schedule();
        }
      }
    };
    const onVisibility = () => {
      if (timer) clearTimeout(timer);
      timer = null;
      if (visible()) run();
    };
    document.addEventListener("visibilitychange", onVisibility);
    schedule();
    return () => {
      stopped = true;
      if (timer) clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [enabled, intervalMs]);
}
