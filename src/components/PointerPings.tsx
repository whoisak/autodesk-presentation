import type { Ping } from "@/lib/usePointerSync";

export function PointerPings({ pings }: { pings: Ping[] }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {pings.map((p) => (
        <span
          key={p.id}
          className="absolute"
          style={{
            left: `${p.x * 100}%`,
            top: `${p.y * 100}%`,
            transform: "translate(-50%, -50%)",
          }}
        >
          <span
            className="block rounded-full"
            style={{
              width: 28,
              height: 28,
              background: "oklch(0.7 0.2 25 / 0.55)",
              boxShadow: "0 0 0 4px oklch(0.7 0.2 25 / 0.25)",
              animation: "akf-ping 1.3s ease-out forwards",
            }}
          />
        </span>
      ))}
      <style>{`
        @keyframes akf-ping {
          0%   { transform: scale(0.4); opacity: 0.9; }
          70%  { transform: scale(2.2); opacity: 0.35; }
          100% { transform: scale(2.8); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
