"use client"
import { useEffect, useMemo, useRef, useState } from "react"
import { animate, useInView, useMotionValue, useReducedMotion } from "framer-motion"

type AnimatedNumberProps = {
  // Target value to animate to
  value: number
  // Duration in seconds
  duration?: number
  // Format output number
  format?: (v: number) => string
  // Start animation when visible
  onceInView?: boolean
  // Optional className for wrapper span
  className?: string
  // Optional aria-label for accessibility (e.g., with units)
  ariaLabel?: string
}

export function AnimatedNumber({
  value,
  duration = 1.2,
  format,
  onceInView = true,
  className,
  ariaLabel,
}: AnimatedNumberProps) {
  const prefersReducedMotion = useReducedMotion()
  const ref = useRef<HTMLSpanElement | null>(null)
  const inView = useInView(ref, { once: onceInView })
  const motionValue = useMotionValue(0)
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const unsub = motionValue.on("change", (latest) => setDisplay(latest))
    return () => unsub()
  }, [motionValue])

  useEffect(() => {
    if (!inView && onceInView) return
    if (prefersReducedMotion) {
      motionValue.set(value)
      return
    }
    const controls = animate(motionValue, value, {
      duration,
      ease: "easeOut",
    })
    return () => controls.stop()
  }, [inView, value, duration, motionValue, prefersReducedMotion, onceInView])

  const text = useMemo(() => {
    const v = Number.isFinite(display) ? display : 0
    return format ? format(v) : Math.round(v).toLocaleString()
  }, [display, format])

  return (
    <span ref={ref} className={className} aria-label={ariaLabel}>
      {text}
    </span>
  )
}
