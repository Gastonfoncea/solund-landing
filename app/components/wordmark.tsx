import { Sun } from "@/app/components/sun";

/** El sol del ícono + "Solund". El sol es decorativo: el nombre lo dice. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <Sun className="h-[1.35em] w-[1.35em]" />
      <span className="font-display text-[1.05em] font-extrabold tracking-[-0.025em]">
        Solund
      </span>
    </span>
  );
}
