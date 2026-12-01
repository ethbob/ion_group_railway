"use client"

import { useEffect, useState } from "react"

export function TermsToc({ items, label = "Contents" }: { items: { id: string; title: string }[]; label?: string }) {
  const [current, setCurrent] = useState(items[0]?.id ?? "")

  useEffect(() => {
    const nodes = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => !!node)
    if (!nodes.length || typeof IntersectionObserver === "undefined") return
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible[0]) setCurrent(visible[0].target.id)
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    )
    nodes.forEach((node) => obs.observe(node))
    return () => obs.disconnect()
  }, [items])

  return (
    <nav className="toc" aria-label={label}>
      <h2>{label}</h2>
      <ol>
        {items.map((item, index) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className={current === item.id ? "on" : undefined} aria-current={current === item.id ? "true" : undefined}>
              <span className="n">{index + 1}.</span>
              <span className="toc-t">{item.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
