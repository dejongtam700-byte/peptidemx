"use client";

import { whatsappUrl } from "@/lib/site";
import { track } from "@/lib/analytics";

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.92 9.92 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.07.9.92-3-.2-.31a8.2 8.2 0 1 1 6.83 3.74Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06a6.73 6.73 0 0 1-3.35-2.93c-.25-.44.25-.41.72-1.36.08-.16.04-.3-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.48a.92.92 0 0 0-.66.31 2.79 2.79 0 0 0-.87 2.07 4.84 4.84 0 0 0 1.02 2.57 11.1 11.1 0 0 0 4.25 3.75c1.58.68 2.2.74 2.99.62.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("contact_click", { location: "floating" })}
      className="group fixed bottom-4 right-4 z-50 inline-flex min-h-12 items-center gap-2.5 rounded-full border border-teal/30 bg-abyss/85 py-2 pl-3 pr-4 text-sm font-semibold text-ink shadow-[0_10px_40px_-10px_rgba(56,217,197,0.45)] backdrop-blur-md transition hover:border-teal hover:bg-deep md:bottom-6 md:right-6"
      aria-label="Contáctanos por WhatsApp (abre en una pestaña nueva)"
    >
      <span className="relative grid h-8 w-8 place-items-center rounded-full bg-teal text-abyss">
        <span className="absolute inset-0 rounded-full bg-teal/60 motion-safe:animate-[pulse-ring_2.4s_ease-out_infinite]" aria-hidden />
        <WhatsAppIcon className="relative h-4 w-4" />
      </span>
      Contáctanos
    </a>
  );
}
