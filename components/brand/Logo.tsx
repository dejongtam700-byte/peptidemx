import Link from "next/link";

/** Símbolo: tres residuos enlazados en ángulo de 120° con un enlace activo (turquesa). */
export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
      <path d="M8 22.5 16 9.5l8 13" stroke="url(#lm-g)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="8" cy="22.5" r="4" fill="#070D17" stroke="#F5F8FC" strokeWidth="1.6" />
      <circle cx="16" cy="9.5" r="4" fill="#38D9C5" />
      <circle cx="24" cy="22.5" r="4" fill="#070D17" stroke="#4F8BFF" strokeWidth="1.6" />
      <circle cx="16" cy="9.5" r="1.4" fill="#070D17" />
      <defs>
        <linearGradient id="lm-g" x1="8" y1="22" x2="24" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5F8FC" />
          <stop offset=".5" stopColor="#38D9C5" />
          <stop offset="1" stopColor="#4F8BFF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label="PeptideMX — Inicio">
      <LogoMark className="h-7 w-7 transition-transform duration-500 group-hover:rotate-[120deg]" />
      <span className="text-[1.15rem] font-semibold tracking-[-0.04em] text-ink">
        Peptide<span className="font-mono text-[0.95rem] font-medium tracking-normal text-teal">MX</span>
      </span>
    </Link>
  );
}
