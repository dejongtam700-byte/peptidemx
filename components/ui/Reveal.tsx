/**
 * Aparición al hacer scroll con CSS puro (scroll-driven animations). Sin JavaScript:
 * si el navegador no lo soporta o el usuario prefiere menos movimiento, el contenido se muestra sin animar.
 */
export function Reveal({ children, className = "", as: Tag = "div" }: { children: React.ReactNode; className?: string; as?: "div" | "section" | "li" }) {
  return <Tag className={`reveal ${className}`}>{children}</Tag>;
}
