"use client"

import { useEffect, useState, useCallback, useRef } from "react"
import { Search, X } from "lucide-react"

const LENS_D = 220   // lens diameter px
const HALF   = LENS_D / 2

export function MagnifierButton() {
  const [active,  setActive]  = useState(false)
  const [zoom,    setZoom]    = useState(2.5)
  const [pos,     setPos]     = useState({ x: -9999, y: -9999 })
  const [visible, setVisible] = useState(false)

  const toggle = useCallback(() => setActive(a => !a), [])

  /* keyboard */
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input,textarea")) return
      if (e.key === "m" || e.key === "M") toggle()
      if (e.key === "Escape") { setActive(false); setVisible(false) }
    }
    window.addEventListener("keydown", fn)
    return () => window.removeEventListener("keydown", fn)
  }, [toggle])

  /* hide cursor, track mouse */
  useEffect(() => {
    document.body.style.cursor = active ? "none" : ""
    if (!active) setVisible(false)
    return () => { document.body.style.cursor = "" }
  }, [active])

  useEffect(() => {
    if (!active) return
    const move = (e: MouseEvent) => { setPos({ x: e.clientX, y: e.clientY }); setVisible(true) }
    const out  = () => setVisible(false)
    window.addEventListener("mousemove",  move, { passive: true })
    window.addEventListener("mouseleave", out)
    return () => {
      window.removeEventListener("mousemove",  move)
      window.removeEventListener("mouseleave", out)
    }
  }, [active])

  /* scroll-wheel zoom */
  useEffect(() => {
    if (!active) return
    const fn = (e: WheelEvent) => {
      e.preventDefault()
      setZoom(z => e.deltaY < 0
        ? Math.min(4,   +(z + 0.25).toFixed(2))
        : Math.max(1.5, +(z - 0.25).toFixed(2)))
    }
    window.addEventListener("wheel", fn, { passive: false })
    return () => window.removeEventListener("wheel", fn)
  }, [active])

  return (
    <>
      {/* ── Lens ── */}
      {active && visible && (
        <Lens x={pos.x} y={pos.y} zoom={zoom} />
      )}

      {/* ── Navbar button ── */}
      <button
        onClick={toggle}
        aria-label={active ? "Disable magnifier" : "Enable magnifier (M)"}
        title={active ? `${zoom}× · scroll to zoom · Esc to exit` : "Magnifier (M)"}
        className={[
          "relative flex items-center justify-center w-8 h-8 transition-all duration-200",
          active
            ? "bg-white text-black"
            : "text-white/45 hover:text-white hover:bg-white/8",
        ].join(" ")}
      >
        {active ? <X className="w-[14px] h-[14px]" /> : <Search className="w-[14px] h-[14px]" />}
        {active && (
          <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-white rounded-full animate-ping" />
        )}
      </button>

      {/* ── Hint bar ── */}
      {active && <HintBar />}
    </>
  )
}

/* ─────────────────────────────────────────────────────────
   Lens component
   Works by:
   1. Creating a fixed-position circular clip container
   2. Inside it, rendering a <div> that is position:fixed,
      full-viewport, scaled by zoom, translated so the cursor
      point maps to lens centre — then using CSS
      `backdrop-filter: brightness(1)` to force the browser
      to composite the actual painted pixels below it.
      Since backdrop-filter applies to what's BEHIND the element,
      and the element covers the full viewport when scaled,
      the circular clip shows the magnified real content.
─────────────────────────────────────────────────────────── */
function Lens({ x, y, zoom }: { x: number; y: number; zoom: number }) {
  const scrollY = useScrollY()

  /* Translation: we want the document point (x, y+scrollY) to appear
     at the lens centre (HALF, HALF) after scaling from origin (0,0).
     After scale(zoom): point is at (x*zoom, (y+scrollY)*zoom).
     We want it at (HALF, HALF) inside the inner div.
     inner div is position:fixed top:0 left:0, so we translate it:
       tx = HALF/zoom - x
       ty = HALF/zoom - (y + scrollY)
     Then scale(zoom) makes: x+tx → x*zoom + HALF - x*zoom = HALF ✓
  */
  const tx = HALF / zoom - x
  const ty = HALF / zoom - (y + scrollY)

  return (
    <div
      aria-hidden="true"
      style={{
        position:      "fixed",
        left:          x - HALF,
        top:           y - HALF,
        width:         LENS_D,
        height:        LENS_D,
        borderRadius:  "50%",
        overflow:      "hidden",
        pointerEvents: "none",
        zIndex:        2147483647,
        border:        "1.5px solid rgba(255,255,255,0.25)",
        boxShadow:     "0 0 0 1px rgba(0,0,0,0.6), 0 12px 56px rgba(0,0,0,0.85)",
      }}
    >
      {/* The inner div is scaled and translated to magnify the area under the cursor.
          backdrop-filter: brightness(1) forces the browser to sample the real
          pixels beneath — this is the key that makes the magnification visible. */}
      <div
        style={{
          position:        "fixed",
          inset:           0,
          transformOrigin: "0 0",
          transform:       `scale(${zoom}) translate(${tx}px, ${ty}px)`,
          willChange:      "transform",
          // Force a new stacking context and compositing layer so the
          // browser renders real page content through this element
          backdropFilter:  "brightness(1.05) contrast(1.02)",
          WebkitBackdropFilter: "brightness(1.05) contrast(1.02)",
        }}
      />

      {/* Crosshair */}
      <svg
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        width={LENS_D} height={LENS_D}
        viewBox={`0 0 ${LENS_D} ${LENS_D}`}
      >
        <circle cx={HALF} cy={HALF} r={4} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
        <line x1={HALF} y1={HALF - 10} x2={HALF} y2={HALF - 5}
          stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />
        <line x1={HALF} y1={HALF + 5} x2={HALF} y2={HALF + 10}
          stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />
        <line x1={HALF - 10} y1={HALF} x2={HALF - 5} y2={HALF}
          stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />
        <line x1={HALF + 5} y1={HALF} x2={HALF + 10} y2={HALF}
          stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />
      </svg>

      {/* Zoom label */}
      <span style={{
        position:      "absolute",
        bottom:        10,
        left:          0,
        right:         0,
        textAlign:     "center",
        fontSize:      10,
        fontFamily:    "monospace",
        color:         "rgba(255,255,255,0.3)",
        letterSpacing: "0.12em",
        pointerEvents: "none",
        userSelect:    "none",
      }}>
        {zoom}×
      </span>
    </div>
  )
}

/* live scroll-y hook */
function useScrollY() {
  const [sy, setSy] = useState(0)
  useEffect(() => {
    const fn = () => setSy(window.scrollY)
    window.addEventListener("scroll", fn, { passive: true })
    setSy(window.scrollY)
    return () => window.removeEventListener("scroll", fn)
  }, [])
  return sy
}

/* hint bar */
function HintBar() {
  const [show, setShow] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 3500)
    return () => clearTimeout(t)
  }, [])
  if (!show) return null
  return (
    <div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[999998] px-4 py-2 bg-[#111]/95 border border-white/8 backdrop-blur-lg pointer-events-none"
      style={{ borderRadius: "2px", animation: "hintOut 3.5s ease forwards" }}
    >
      <p className="text-[11px] text-white/40 font-mono tracking-wider whitespace-nowrap">
        Hover to magnify · Scroll wheel to zoom · M or Esc to exit
      </p>
      <style>{`@keyframes hintOut{0%,65%{opacity:1}100%{opacity:0}}`}</style>
    </div>
  )
}
