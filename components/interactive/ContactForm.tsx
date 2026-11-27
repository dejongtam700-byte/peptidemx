"use client";

import { useState } from "react";
import { whatsappUrl } from "@/lib/site";
import { track } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/layout/WhatsAppButton";

const TOPICS = ["Información general sobre PeptideMX", "Pregunta sobre un contenido del sitio", "Reportar un error o una corrección", "Colaboración editorial o académica", "Problema técnico con el sitio"];

/** Compone un mensaje general para WhatsApp. No almacena datos ni solicita información de salud. */
export function ContactForm() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [msg, setMsg] = useState("");
  const text = [`Hola, me gustaría recibir información general sobre PeptideMX.`, name && `Mi nombre es ${name}.`, `Tema: ${topic}.`, msg && msg].filter(Boolean).join(" ");
  return (
    <form
      className="space-y-6"
      onSubmit={(e) => { e.preventDefault(); track("contact_click", { location: "form" }); window.open(whatsappUrl(text), "_blank", "noopener,noreferrer"); }}
      aria-describedby="form-note"
    >
      <div>
        <label htmlFor="c-name" className="block text-sm font-medium">Nombre <span className="text-muted">(opcional)</span></label>
        <input id="c-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" maxLength={60} className="mt-2 min-h-12 w-full rounded-xl border border-line-strong bg-abyss px-4 text-ink placeholder:text-muted/60 focus:border-teal focus:outline-none" />
      </div>
      <div>
        <label htmlFor="c-topic" className="block text-sm font-medium">Tema</label>
        <select id="c-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-line-strong bg-abyss px-4 text-ink focus:border-teal focus:outline-none">
          {TOPICS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="c-msg" className="block text-sm font-medium">Mensaje <span className="text-muted">(opcional)</span></label>
        <textarea id="c-msg" value={msg} onChange={(e) => setMsg(e.target.value)} rows={4} maxLength={500} className="mt-2 w-full rounded-xl border border-line-strong bg-abyss p-4 text-ink focus:border-teal focus:outline-none" aria-describedby="msg-hint" />
        <p id="msg-hint" className="mt-2 text-xs text-muted">Por favor, no incluyas información de salud personal.</p>
      </div>
      <button type="submit" className="btn btn-primary w-full justify-center sm:w-auto"><WhatsAppIcon />Continuar en WhatsApp</button>
      <p id="form-note" className="text-xs leading-relaxed text-muted">Al continuar se abrirá WhatsApp con tu mensaje. No guardamos estos datos. No atendemos consultas médicas, pedidos ni ventas.</p>
    </form>
  );
}
