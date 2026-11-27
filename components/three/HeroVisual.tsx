"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { VialsStatic } from "@/components/illustrations/VialsStatic";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Renderiza primero un SVG estático (sin JavaScript, sin bloquear el LCP) y, cuando el
 * navegador está inactivo y el dispositivo lo permite, carga la escena 3D de forma diferida.
 */
export function HeroVisual() {
  const reduce = useReducedMotion();
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string }; deviceMemory?: number };
    const conn = nav.connection;
    // La escena 3D sólo se carga en pantallas amplias y equipos capaces; el resto conserva el SVG estático.
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    const capable = (nav.hardwareConcurrency ?? 4) >= 4 && (nav.deviceMemory ?? 8) >= 4;
    const slowNet = conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? "");
    if (!wide || !capable || slowNet || !webglAvailable()) return;
    const start = () => setLoad(true);
    const hasIdle = typeof window.requestIdleCallback === "function";
    const id = hasIdle ? window.requestIdleCallback(start, { timeout: 2500 }) : window.setTimeout(start, 1200);
    return () => {
      if (hasIdle) window.cancelIdleCallback(id);
      else clearTimeout(id);
    };
  }, []);

  return (
    <div ref={host} className="relative aspect-square w-full">
      <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-0" : "opacity-100"}`}>
        <VialsStatic className="h-full w-full animate-float-slow" />
      </div>
      {load && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <HeroScene still={!!reduce} active={visible} onReady={() => setReady(true)} />
        </div>
      )}
      <p className="eyebrow pointer-events-none absolute bottom-2 right-2 !text-[0.6rem] text-muted">Ilustración · viales genéricos</p>
    </div>
  );
}
