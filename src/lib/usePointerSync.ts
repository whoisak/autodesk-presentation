import { useCallback, useEffect, useRef, useState } from "react";

const CHANNEL = "akf-deck-pointer";
const PING_TTL = 1400;

export type Ping = { id: number; x: number; y: number };
type Message = { id: number; x: number; y: number; ts: number };

export function usePointerSync() {
  const [pings, setPings] = useState<Ping[]>([]);
  const channelRef = useRef<BroadcastChannel | null>(null);
  const nextId = useRef(1);

  const addPing = useCallback((p: Ping) => {
    setPings((prev) => [...prev, p]);
    window.setTimeout(() => {
      setPings((prev) => prev.filter((x) => x.id !== p.id));
    }, PING_TTL);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let bc: BroadcastChannel | null = null;
    try {
      bc = new BroadcastChannel(CHANNEL);
      channelRef.current = bc;
      bc.onmessage = (e: MessageEvent<Message>) => {
        const d = e.data;
        if (!d || typeof d.x !== "number" || typeof d.y !== "number") return;
        addPing({ id: d.id, x: d.x, y: d.y });
      };
    } catch {
      /* no-op */
    }
    return () => {
      bc?.close();
      channelRef.current = null;
    };
  }, [addPing]);

  const sendPing = useCallback(
    (x: number, y: number) => {
      const id = Date.now() + nextId.current++;
      addPing({ id, x, y });
      try {
        channelRef.current?.postMessage({ id, x, y, ts: Date.now() } satisfies Message);
      } catch {
        /* no-op */
      }
    },
    [addPing],
  );

  return { pings, sendPing };
}
