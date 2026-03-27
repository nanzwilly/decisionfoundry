import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="text-4xl font-bold text-dark-gray mb-6 font-heading">{children}</h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-3xl font-bold text-dark-gray mb-4 mt-8 font-heading">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl font-semibold text-dark-gray mb-3 mt-6 font-heading">{children}</h3>
    ),
    p: ({ children }) => (
      <p className="text-text-secondary leading-relaxed mb-4">{children}</p>
    ),
    ul: ({ children }) => (
      <ul className="list-disc list-inside mb-4 space-y-2 text-text-secondary">{children}</ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal list-inside mb-4 space-y-2 text-text-secondary">{children}</ol>
    ),
    a: ({ href, children }) => (
      <a href={href} className="text-primary-blue hover:text-primary-blue-dark underline">
        {children}
      </a>
    ),
    strong: ({ children }) => (
      <strong className="font-semibold text-dark-gray">{children}</strong>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-primary-blue pl-4 italic text-text-secondary my-4">
        {children}
      </blockquote>
    ),
    table: ({ children }) => (
      <div className="overflow-x-auto mb-4">
        <table className="min-w-full border-collapse border border-border">{children}</table>
      </div>
    ),
    th: ({ children }) => (
      <th className="border border-border bg-light-bg px-4 py-2 text-left font-semibold text-dark-gray">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="border border-border px-4 py-2 text-text-secondary">{children}</td>
    ),
    ...components,
  };
}
