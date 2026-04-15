import { cn } from "@/lib/utils";

interface CosmicBackdropProps {
  className?: string;
}

export function CosmicBackdrop({ className }: CosmicBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(103,232,249,0.16),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.18),transparent_26%),radial-gradient(circle_at_45%_110%,rgba(99,102,241,0.12),transparent_34%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.95)_1px,transparent_1.4px)] bg-[size:2.8rem_2.8rem] opacity-20 animate-[twinkle_10s_ease-in-out_infinite]" />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle,rgba(125,211,252,0.8)_1px,transparent_1.3px)] bg-[size:4.6rem_4.6rem] opacity-10 animate-[drift_24s_linear_infinite]"
        style={{ backgroundPosition: "1.5rem 1.5rem" }}
      />
      <div className="absolute -top-24 right-[-5rem] h-72 w-72 rounded-full bg-cyan-400/12 blur-3xl animate-[float_12s_ease-in-out_infinite]" />
      <div className="absolute bottom-[-7rem] left-[-4rem] h-80 w-80 rounded-full bg-blue-500/12 blur-3xl animate-[float_16s_ease-in-out_infinite]" />
      <div className="absolute left-1/2 top-16 h-px w-[78%] -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent" />
    </div>
  );
}
