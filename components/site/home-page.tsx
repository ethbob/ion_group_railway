"use client"

import { useEffect, useRef, useState } from "react"
import { CountUp } from "@/components/count-up"
import { Reveal } from "@/components/reveal"
import { useLanguage } from "@/lib/language-context"
import { CALENDLY, TELEGRAM_CHANNEL, TELEGRAM_MANAGER } from "@/lib/translations"
import { ArrowIcon } from "./arrow-icon"
import { Mark } from "./mark"
import { SiteFooter } from "./site-footer"
import { SiteHeader } from "./site-header"

function HeroMark() {
  const ref = useRef<HTMLImageElement>(null)
  useEffect(() => {
    const img = ref.current
    if (!img) return
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (media.matches) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const shift = Math.max(-8, Math.min(8, window.scrollY / 40))
        img.style.transform = `translate3d(0, ${shift}px, 0)`
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  return (
    <div className="hero-mark">
      <picture>
        <source
          srcSet="/brand/ion-3d-light-shadow-480.webp 480w, /brand/ion-3d-light-shadow.webp 887w"
          sizes="(max-width: 767px) 240px, 400px"
          type="image/webp"
        />
        <img
          ref={ref}
          src="/brand/ion-3d-light-shadow.png"
          alt="ION"
          width={887}
          height={1392}
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
      </picture>
    </div>
  )
}

function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<boolean[]>(() => items.map((_, index) => index === 0))
  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const expanded = open[index] ?? false
        const panelId = `faq-panel-${index}`
        const buttonId = `faq-button-${index}`
        return (
          <div className={expanded ? "qa open" : "qa"} key={index}>
            <h3>
              <button
                id={buttonId}
                className="qa-q"
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() =>
                  setOpen((prev) => prev.map((value, itemIndex) => (itemIndex === index ? !value : value)))
                }
              >
                <span>{item.q}</span>
                <span className="qa-ic" aria-hidden="true" />
              </button>
            </h3>
            <div className="qa-a" id={panelId} role="region" aria-labelledby={buttonId}>
              <div aria-hidden={expanded ? undefined : true}>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function HomePage() {
  const { t } = useLanguage()
  const stats = [
    { value: "20+", label: t.stats.projects },
    { value: "$1,000,000", label: t.stats.raised },
    { value: "1.2M", label: t.stats.community },
  ]

  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero" id="hero">
          <div className="container">
            <div className="grid">
              <div className="hero-copy">
                <h1 className="t-display two-tone">
                  <span className="l1">{t.hero.line1}</span>
                  <span className="l2">{t.hero.line2}</span>
                </h1>
                <div className="hero-cta">
                  <a className="btn btn-primary" href={CALENDLY} target="_blank" rel="noopener">
                    {t.cta.book}
                  </a>
                </div>
              </div>
              <HeroMark />
            </div>
          </div>
        </section>

        <section className="stats" aria-label={t.a11y.stats}>
          <div className="container">
            <Reveal>
              <div className="grid">
                <p className="lead">{t.hero.lead}</p>
              </div>
              <div className="grid stats-row">
                {stats.map((stat) => (
                  <div className="stat" key={stat.value}>
                    <CountUp value={stat.value} className="t-stat" />
                    <span className="label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section" id="services">
          <div className="container">
            <Reveal>
              <div className="sec-head">
                <h2 className="t-h1 two-tone">
                  <span className="l1">{t.services.line1}</span>
                  <span className="l2">{t.services.line2}</span>
                </h2>
                <p className="sub">{t.services.sub}</p>
              </div>
              <div className="grid services-list">
                {t.services.items.map((item) => (
                  <div className="svc" key={item.title}>
                    <h3 className="t-h3">{item.title}</h3>
                    <p className="t-body">{item.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section no-top" id="cases">
          <div className="container">
            <Reveal>
              <div className="sec-head">
                <h2 className="t-h1">{t.cases.title}</h2>
              </div>
              <div className="cases">
                {t.cases.items.map((item) => (
                  <a className="case" key={item.name} href={item.href} target="_blank" rel="noopener">
                    <div className="case-name">
                      <h3 className="t-h3">{item.name}</h3>
                      {item.meta ? <span className="case-meta">{item.meta}</span> : null}
                    </div>
                    <div className="case-result">
                      <b>{item.result}</b>
                      <span>{item.caption}</span>
                    </div>
                    <span className="case-go" aria-hidden="true">
                      <ArrowIcon />
                    </span>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="band-wrap" aria-label={t.a11y.slogan}>
          <div className="container">
            <Reveal>
              <div className="band on-dark">
                <div className="band-mark">
                  <Mark name="dark" />
                </div>
                <div className="band-copy">
                  <p className="t-h1">
                    <span style={{ display: "block" }}>{t.band.line1}</span>
                    <span className="l2" style={{ display: "block" }}>
                      {t.band.line2}
                    </span>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section" id="process">
          <div className="container">
            <Reveal>
              <div className="sec-head">
                <h2 className="t-h1 two-tone">
                  <span className="l1">{t.process.line1}</span>
                  <span className="l2">{t.process.line2}</span>
                </h2>
              </div>
              <div className="grid steps">
                {t.process.items.map((item) => (
                  <div className="step" key={item.title}>
                    <span className="cube" aria-hidden="true" />
                    <h3 className="t-h3">{item.title}</h3>
                    <p className="t-body">{item.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section no-top" id="faq">
          <div className="container">
            <Reveal>
              <div className="grid faq-grid">
                <h2 className="t-h1">{t.faq.title}</h2>
                <FaqList items={t.faq.items} />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section no-top" id="pricing">
          <div className="container">
            <Reveal>
              <div className="pricing">
                <div className="pricing-copy">
                  <h2 className="t-h1">{t.pricing.title}</h2>
                  <p className="t-body-l">{t.pricing.body}</p>
                  <div className="pricing-cta">
                    <a className="btn btn-primary" href={TELEGRAM_MANAGER} target="_blank" rel="noopener">
                      {t.pricing.telegram}
                    </a>
                    <a className="btn btn-secondary" href={CALENDLY} target="_blank" rel="noopener">
                      {t.cta.book}
                    </a>
                  </div>
                  <p className="audit-note t-small">{t.pricing.audit}</p>
                </div>
                <div className="stickers" aria-hidden="true">
                  <div className="sticker sticker-dark">
                    <Mark name="dark" />
                  </div>
                  <div className="sticker sticker-light">
                    <Mark name="light-shadow" />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="container contact">
            <Reveal className="contact-stack">
              <div className="contact-mark">
                <Mark name="light-shadow" />
              </div>
              <h2 className="t-h1">{t.contact.title}</h2>
              <p className="t-body-l">{t.contact.body}</p>
              <div className="contact-cta">
                <a className="btn btn-primary" href={TELEGRAM_MANAGER} target="_blank" rel="noopener">
                  {t.contact.manager}
                </a>
                <a className="btn btn-secondary" href={TELEGRAM_CHANNEL} target="_blank" rel="noopener">
                  {t.contact.channel}
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter home />
    </>
  )
}
