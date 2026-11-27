import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import { slugify } from "@/lib/blog-slug";

function text(children: React.ReactNode): string {
  if (typeof children === "string") return children;
  if (Array.isArray(children)) return children.map(text).join("");
  if (children && typeof children === "object" && "props" in children) return text((children as { props: { children?: React.ReactNode } }).props.children);
  return "";
}

export const mdxComponents: MDXComponents = {
  h2: ({ children }) => <h2 id={slugify(text(children))}>{children}</h2>,
  h3: ({ children }) => <h3 id={slugify(text(children))}>{children}</h3>,
  a: ({ href = "", children }) =>
    href.startsWith("/") ? (
      <Link href={href}>{children}</Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer">{children}<span className="sr-only"> (abre en una pestaña nueva)</span></a>
    ),
};
