"use client"

/** Smoothly scrolls to the top of the page and drops the #hash (instant when reduced motion is on). */
export function scrollToTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (window.location.hash) {
    window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search)
  }
  window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" })
}
