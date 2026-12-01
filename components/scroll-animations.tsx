"use client"

import { useEffect, useRef, ReactNode } from "react"

/* ─────────────────────────────────────────────────────────
   CSS injected once — all animation keyframes live here
───────────────────────────────────────────────────────── */
const ANIMATION_CSS = `
  /* Scroll progress bar */
  #scroll-progress-bar {
    position: fixed;
    top: 0;
    left: 0;
    height: 1px;
    background: rgba(255,255,255,0.5);
    transform-origin: left;
    transform: scaleX(0);
    z-index: 9999;
    transition: none;
  }

  /* Base reveal state */
  [data-reveal] {
    opacity: 0;
    transition-property: opacity, transform, filter;
    transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
    transition-duration: 0.9s;
    will-change: opacity, transform;
  }

  [data-reveal="up"] {
    transform: translateY(40px);
  }
  [data-reveal="down"] {
    transform: translateY(-30px);
  }
  [data-reveal="left"] {
    transform: translateX(50px);
  }
  [data-reveal="right"] {
    transform: translateX(-50px);
  }
  [data-reveal="scale"] {
    transform: scale(0.92);
  }
  [data-reveal="blur"] {
    transform: translateY(20px);
    filter: blur(8px);
  }

  /* Visible state */
  [data-reveal].is-visible {
    opacity: 1;
    transform: none;
    filter: none;
  }

  /* Stagger children */
  [data-stagger] > * {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.7s cubic-bezier(0.16,1,0.3,1),
                transform 0.7s cubic-bezier(0.16,1,0.3,1);
  }
  [data-stagger].is-visible > *:nth-child(1)  { opacity:1; transform:none; transition-delay: 0ms; }
  [data-stagger].is-visible > *:nth-child(2)  { opacity:1; transform:none; transition-delay: 80ms; }
  [data-stagger].is-visible > *:nth-child(3)  { opacity:1; transform:none; transition-delay: 160ms; }
  [data-stagger].is-visible > *:nth-child(4)  { opacity:1; transform:none; transition-delay: 240ms; }
  [data-stagger].is-visible > *:nth-child(5)  { opacity:1; transform:none; transition-delay: 320ms; }
  [data-stagger].is-visible > *:nth-child(6)  { opacity:1; transform:none; transition-delay: 400ms; }
  [data-stagger].is-visible > *:nth-child(7)  { opacity:1; transform:none; transition-delay: 480ms; }
  [data-stagger].is-visible > *:nth-child(8)  { opacity:1; transform:none; transition-delay: 560ms; }
  [data-stagger].is-visible > *:nth-child(9)  { opacity:1; transform:none; transition-delay: 640ms; }
  [data-stagger].is-visible > *:nth-child(10) { opacity:1; transform:none; transition-delay: 720ms; }
  [data-stagger].is-visible > *:nth-child(n+11) { opacity:1; transform:none; transition-delay: 800ms; }

  /* Line draw — horizontal rule that grows */
  [data-line] {
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 1.2s cubic-bezier(0.16,1,0.3,1);
  }
  [data-line].is-visible {
    transform: scaleX(1);
  }

  /* Counter number flip */
  [data-counter] {
    display: inline-block;
    overflow: hidden;
  }

  /* Parallax elements — transform set via JS */
  [data-parallax] {
    will-change: transform;
  }

  /* Section active highlight on scroll */
  [data-section-highlight] {
    transition: opacity 0.4s ease;
  }

  /* Cursor glow dot */
  #cursor-glow {
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%);
    pointer-events: none;
    z-index: 1;
    transform: translate(-50%, -50%);
    transition: opacity 0.3s ease;
    mix-blend-mode: screen;
  }
`

/* ─────────────────────────────────────────────────────────
   ScrollAnimationProvider — mounts once, wires everything
───────────────────────────────────────────────────────── */
export function ScrollAnimationProvider() {
  useEffect(() => {
    /* ── Inject CSS ── */
    const style = document.createElement("style")
    style.id = "scroll-anim-styles"
    if (!document.getElementById("scroll-anim-styles")) {
      style.textContent = ANIMATION_CSS
      document.head.appendChild(style)
    }

    /* ── Scroll progress bar ── */
    const bar = document.createElement("div")
    bar.id = "scroll-progress-bar"
    document.body.appendChild(bar)

    /* ── Cursor glow ── */
    const glow = document.createElement("div")
    glow.id = "cursor-glow"
    document.body.appendChild(glow)

    const onMouseMove = (e: MouseEvent) => {
      glow.style.left = e.clientX + "px"
      glow.style.top  = e.clientY + "px"
    }
    window.addEventListener("mousemove", onMouseMove)

    /* ── IntersectionObserver for [data-reveal] and [data-stagger] ── */
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement
            const delay = el.dataset.delay ?? "0"
            setTimeout(() => el.classList.add("is-visible"), parseInt(delay))
            revealObs.unobserve(el)
          }
        })
      },
      { threshold: 0.08, rootMargin: "0px 0px -60px 0px" }
    )

    /* ── IntersectionObserver for [data-line] ── */
    const lineObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            lineObs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.5 }
    )

    const observe = () => {
      document.querySelectorAll("[data-reveal], [data-stagger]").forEach((el) => revealObs.observe(el))
      document.querySelectorAll("[data-line]").forEach((el) => lineObs.observe(el))
    }
    observe()

    // Re-observe if DOM changes (route change etc.)
    const mutObs = new MutationObserver(observe)
    mutObs.observe(document.body, { childList: true, subtree: true })

    /* ── Scroll handler: progress bar + parallax ── */
    const onScroll = () => {
      const scrolled = window.scrollY
      const total    = document.body.scrollHeight - window.innerHeight
      const progress = total > 0 ? scrolled / total : 0
      bar.style.width = `${progress * 100}%`

      // Parallax
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed  = parseFloat(el.dataset.parallax ?? "0.15")
        const rect   = el.getBoundingClientRect()
        const center = rect.top + rect.height / 2 - window.innerHeight / 2
        el.style.transform = `translateY(${center * speed}px)`
      })
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()

    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("mousemove", onMouseMove)
      revealObs.disconnect()
      lineObs.disconnect()
      mutObs.disconnect()
      bar.remove()
      glow.remove()
    }
  }, [])

  return null
}

/* ─────────────────────────────────────────────────────────
   Helper wrapper components
───────────────────────────────────────────────────────── */
interface RevealProps {
  children: ReactNode
  type?: "up" | "down" | "left" | "right" | "scale" | "blur"
  delay?: number
  className?: string
  as?: keyof JSX.IntrinsicElements
}

export function Reveal({
  children,
  type = "up",
  delay = 0,
  className = "",
  as: Tag = "div",
}: RevealProps) {
  return (
    <Tag
      data-reveal={type}
      data-delay={delay}
      className={className}
    >
      {children}
    </Tag>
  )
}

export function Stagger({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode
  className?: string
  as?: keyof JSX.IntrinsicElements
}) {
  return (
    <Tag data-stagger className={className}>
      {children}
    </Tag>
  )
}

export function DrawLine({ className = "" }: { className?: string }) {
  return (
    <div
      data-line
      className={`h-px bg-white/15 w-full ${className}`}
    />
  )
}
