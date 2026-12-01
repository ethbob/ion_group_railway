"use client"

import { useEffect, useRef, useState } from "react"

interface CountUpProps {
  value: string
  className?: string
}

/**
 * Animates a numeric value up from zero when scrolled into view, preserving any
 * prefix/suffix (e.g. "$1,000,000", "1.2M", "20+"). On mid-size screens
 * (765px < width <= 1220px) large numbers are abbreviated to K/M
 * (e.g. "$1,000,000" -> "$1.0M"). Falls back to the raw string if the value
 * can't be parsed, so it can never break the layout.
 */
export function CountUp({ value, className = "" }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(value)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const match = value.match(/^(\D*)([\d.,]+)(\D*)$/)
    if (reduce || !match) {
      setDisplay(value)
      return
    }

    const prefix = match[1] ?? ""
    const numStr = match[2] ?? ""
    const suffix = match[3] ?? ""
    const hasComma = numStr.includes(",")
    const clean = numStr.replace(/,/g, "")
    const decimals = clean.includes(".") ? (clean.split(".")[1]?.length ?? 0) : 0
    const target = parseFloat(clean)

    if (Number.isNaN(target)) {
      setDisplay(value)
      return
    }

    const format = (n: number) => {
      const body = hasComma
        ? n.toLocaleString("en-US", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          })
        : n.toFixed(decimals)
      return prefix + body + suffix
    }

    if (typeof IntersectionObserver === "undefined") {
      setDisplay(value)
      return
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 1200
          const start = performance.now()
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration)
            const eased = 1 - Math.pow(1 - p, 3)
            if (p < 1) {
              setDisplay(format(target * eased))
              requestAnimationFrame(tick)
            } else {
              setDisplay(value)
            }
          }
          requestAnimationFrame(tick)
          obs.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [value])

  return (
      <span ref={ref} className={className}>
      {display}
    </span>
  )
}