import { useEffect, useState, useCallback, useRef } from "react";

const CHANNEL = "akf-deck-sync";
const STORAGE_KEY = "akf-deck-slide-index";
const POLL_MS = 200;

type Message = { index: number; ts: number };

function readStoredIndex(total: number) {
  if (typeof window === "undefined") return 0;
  const stored = Number(localStorage.getItem(STORAGE_KEY));
  return Number.isFinite(stored) && stored >= 0 && stored < total ? stored : 0;
}

function clampIndex(index: number, total: number) {
  return Math.max(0, Math.min(total - 1, index));
}

export function useDeckSync(total: number) {
  const [index, setIndexState] = useState(() => readStoredIndex(total));

  const channelRef = useRef<BroadcastChannel | null>(null);
  const lastSyncedRef = useRef(index);

  const applySyncedIndex = useCallback((next: number) => {
    const clamped = clampIndex(next, total);
    lastSyncedRef.current = clamped;
    setIndexState(clamped);
  }, [total]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let bc: BroadcastChannel | null = null;
    try {
      bc = new BroadcastChannel(CHANNEL);
      channelRef.current = bc;
      bc.onmessage = (e: MessageEvent<Message>) => {
        if (typeof e.data?.index === "number") applySyncedIndex(e.data.index);
      };
    } catch {
      /* fallback via storage */
    }
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue != null) {
        const n = Number(e.newValue);
        if (Number.isFinite(n)) applySyncedIndex(n);
      }
    };
    const poll = window.setInterval(() => {
      const stored = readStoredIndex(total);
      if (stored !== lastSyncedRef.current) applySyncedIndex(stored);
    }, POLL_MS);

    applySyncedIndex(readStoredIndex(total));
    window.addEventListener("storage", onStorage);
    return () => {
      bc?.close();
      channelRef.current = null;
      window.clearInterval(poll);
      window.removeEventListener("storage", onStorage);
    };
  }, [applySyncedIndex, total]);

  const broadcast = useCallback((next: number) => {
    if (typeof window === "undefined") return;
    const clamped = clampIndex(next, total);
    lastSyncedRef.current = clamped;
    localStorage.setItem(STORAGE_KEY, String(clamped));
    try {
      channelRef.current?.postMessage({ index: clamped, ts: Date.now() } satisfies Message);
    } catch {
      /* older browsers: storage event fallback */
    }
  }, [total]);

  const setIndex = useCallback(
    (next: number | ((prev: number) => number)) => {
      setIndexState((prev) => {
        const target = typeof next === "function" ? next(prev) : next;
        const clamped = clampIndex(target, total);
        broadcast(clamped);
        return clamped;
      });
    },
    [broadcast, total],
  );

  const next = useCallback(() => setIndex((i) => i + 1), [setIndex]);
  const prev = useCallback(() => setIndex((i) => i - 1), [setIndex]);

  return { index, setIndex, next, prev };
}

