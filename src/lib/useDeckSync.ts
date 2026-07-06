import { useEffect, useState, useCallback, useRef } from "react";

const CHANNEL = "akf-deck-sync";
const STORAGE_KEY = "akf-deck-slide-index";

type Message = { index: number; ts: number };

export function useDeckSync(total: number) {
  const [index, setIndexState] = useState(() => {
    if (typeof window === "undefined") return 0;
    const stored = Number(localStorage.getItem(STORAGE_KEY));
    return Number.isFinite(stored) && stored >= 0 && stored < total ? stored : 0;
  });

  const channelRef = useRef<BroadcastChannel | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let bc: BroadcastChannel | null = null;
    try {
      bc = new BroadcastChannel(CHANNEL);
      channelRef.current = bc;
      bc.onmessage = (e: MessageEvent<Message>) => {
        if (typeof e.data?.index === "number") setIndexState(e.data.index);
      };
    } catch {
      /* fallback via storage */
    }
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue != null) {
        const n = Number(e.newValue);
        if (Number.isFinite(n)) setIndexState(n);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      bc?.close();
      channelRef.current = null;
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const broadcast = useCallback((next: number) => {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEY, String(next));
    try {
      channelRef.current?.postMessage({ index: next, ts: Date.now() } satisfies Message);
    } catch {
      /* older browsers: storage event fallback */
    }
  }, []);

  const setIndex = useCallback(
    (next: number | ((prev: number) => number)) => {
      setIndexState((prev) => {
        const target = typeof next === "function" ? next(prev) : next;
        const clamped = Math.max(0, Math.min(total - 1, target));
        broadcast(clamped);
        return clamped;
      });
    },
    [broadcast, total],
  );

  const next = useCallback(() => setIndex((i) => i + 1), [setIndex]);
  const prev = useCallback(() => setIndex((i) => i - 1), [setIndex]);
  const sync = useCallback(() => {
    setIndexState((current) => {
      broadcast(current);
      return current;
    });
  }, [broadcast]);

  return { index, setIndex, next, prev, sync };
}

