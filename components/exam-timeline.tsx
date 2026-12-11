'use client'

import { useEffect, useRef } from 'react'

interface Step {
  title: string
  body: string
}

// The strand fills as the reader scrolls; each stop lights up when the strand reaches it.
// Progress is written to a CSS variable, so scrolling never re-renders React.
export default function ExamTimeline({ steps }: { steps: readonly Step[] }) {
  const ref = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--p', '1')
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const anchor = window.innerHeight * 0.62
      const p = Math.min(1, Math.max(0, (anchor - r.top) / r.height))
      el.style.setProperty('--p', p.toFixed(4))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <ol ref={ref} className="timeline relative">
      {/* Thread: a wavy hair strand drawn top to bottom, revealed by --p. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 400"
        preserveAspectRatio="none"
        className="absolute top-2 bottom-2 left-[3px] h-[calc(100%-1rem)] w-6 overflow-visible text-spruce"
      >
        <path d="M12 0 C 2 50, 22 100, 12 150 S 2 250, 12 300 S 22 375, 12 400" fill="none" stroke="var(--color-line)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <path
          d="M12 0 C 2 50, 22 100, 12 150 S 2 250, 12 300 S 22 375, 12 400"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          pathLength={1}
          style={{ strokeDasharray: 1, strokeDashoffset: 'calc(1 - var(--p))' }}
        />
      </svg>
      {steps.map((s, i) => (
        <li
          key={s.title}
          className="timeline-step relative grid gap-2 pb-16 pl-16 last:pb-0 md:grid-cols-[minmax(0,15rem)_minmax(0,34rem)] md:gap-10 md:pl-20"
          style={{ '--at': (i / (steps.length - 1)) * 0.92 } as React.CSSProperties}
        >
          <span aria-hidden="true" className="dot absolute top-1 left-0 size-[30px] rounded-full border-[3px] border-spruce" />
          <h3 className="font-display text-[clamp(1.6rem,3.2vw,2.5rem)] font-semibold">{s.title}</h3>
          <p className="text-lg text-mute">{s.body}</p>
        </li>
      ))}
    </ol>
  )
}
