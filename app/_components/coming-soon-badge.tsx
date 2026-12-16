/** Pill marking a service that has not launched yet. `sm` fits inline next to menu labels; `onDark` sits on navy panels. */
export function ComingSoonBadge({
  size = "md",
  onDark = false,
  className = "",
}: {
  size?: "sm" | "md";
  onDark?: boolean;
  className?: string;
}) {
  const sm = size === "sm";
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full ${onDark ? "bg-white/10 ring-1 ring-gold/40" : "bg-navy"} font-bold uppercase text-gold-light ${
        sm ? "gap-1.5 px-2 py-0.5 text-[9.5px] tracking-[0.12em]" : "gap-2 px-3 py-1 text-[11px] tracking-[0.14em]"
      } ${className}`}
    >
      <span aria-hidden="true" className={`relative flex ${sm ? "h-1.5 w-1.5" : "h-2 w-2"}`}>
        <span className="absolute inline-flex h-full w-full rounded-full bg-gold-light opacity-75 motion-safe:animate-ping" />
        <span className="relative inline-flex h-full w-full rounded-full bg-gold" />
      </span>
      {sm ? "Soon" : "Coming soon"}
    </span>
  );
}
