"use client";

import { whatsappUrl } from "@/lib/site";
import { track } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/layout/WhatsAppButton";

export function WhatsAppCta({ label = "Contáctanos por WhatsApp", location = "inline", message, className = "btn btn-primary" }: { label?: string; location?: string; message?: string; className?: string }) {
  return (
    <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" onClick={() => track("contact_click", { location })} className={className}>
      <WhatsAppIcon className="h-5 w-5" />
      {label}
      <span className="sr-only"> (abre WhatsApp en una pestaña nueva)</span>
    </a>
  );
}
