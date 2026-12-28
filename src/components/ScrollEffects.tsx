import { Children, useLayoutEffect, useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger, SplitText)

export function HeroScroll({ children, ready }: { children: ReactNode; ready: boolean }) {
  const target = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 0.8], [0, 120])
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.9])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <motion.div ref={target} className="wrap hero__inner"
      style={ready && !reducedMotion ? { y, scale, opacity } : { y: 0, scale: 1, opacity: 1 }}>
      {children}
    </motion.div>
  )
}

export function ScrollText({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  useLayoutEffect(() => {
    const paragraph = ref.current
    if (!paragraph) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      SplitText.create(paragraph, {
        type: 'words',
        onSplit: ({ words }) => gsap.from(words, {
          opacity: 0.2, stagger: 1, duration: 1, ease: 'none',
          scrollTrigger: {
            trigger: paragraph, start: 'clamp(top 85%)', end: 'clamp(bottom 45%)', scrub: true,
          },
        }),
      })
    })
    return () => media.revert()
  }, [children])
  return <p ref={ref} className={className}>{children}</p>
}

export function ScrollCards({ kind, children }: { kind: 'skills' | 'education'; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const grid = ref.current
    if (!grid) return
    const media = gsap.matchMedia()
    media.add({
      motion: '(prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 821px)',
    }, context => {
      if (!context.conditions?.motion) return
      const sideways = kind === 'skills' && context.conditions.desktop
      Array.from(grid.children).forEach((slot, index) => {
        gsap.from(slot.firstElementChild, {
          x: sideways ? (index % 2 === 0 ? -80 : 80) : 0,
          y: sideways ? 0 : 60,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: slot, start: 'clamp(top bottom)', end: 'clamp(top 70%)', scrub: true },
        })
      })
    })
    return () => media.revert()
  }, [kind])
  return (
    <div ref={ref} className={kind === 'skills' ? 'skill-groups' : 'more'}>
      {Children.map(children, child => <div className="scroll-card-slot"><div>{child}</div></div>)}
    </div>
  )
}

export function ContactZoom({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const panel = ref.current
    if (!panel) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(panel, {
        scale: 0.9, opacity: 0, ease: 'none', transformOrigin: 'top center',
        scrollTrigger: { trigger: panel.parentElement, start: 'clamp(top bottom)', end: 'clamp(top 70%)', scrub: true },
      })
    })
    return () => media.revert()
  }, [])
  return <div ref={ref} className="wrap">{children}</div>
}

export function ScrollDivider() {
  const ref = useRef<HTMLHRElement>(null)
  useLayoutEffect(() => {
    const line = ref.current
    if (!line) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(line, {
        scaleX: 0, transformOrigin: 'left', ease: 'none',
        scrollTrigger: { trigger: line, start: 'clamp(top 96%)', end: 'clamp(top 62%)', scrub: true },
      })
    })
    return () => media.revert()
  }, [])
  return <hr ref={ref} className="scroll-divider" aria-hidden="true" />
}

export function StackedProjects({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const stack = ref.current
    if (!stack) return
    const navbar = document.querySelector('.navbar')
    const cards = Array.from(stack.querySelectorAll<HTMLElement>(':scope > .project'))
    const desktopMotion = window.matchMedia('(min-width: 821px) and (prefers-reduced-motion: no-preference)')
    let frame = 0
    let stacking = false
    const updateOverlap = () => {
      frame = 0
      if (!stacking) return
      const bounds = cards.map(card => card.getBoundingClientRect())
      cards.slice(0, -1).forEach((card, index) => {
        const next = bounds[index + 1]
        const covered = bounds.slice(index + 1).reduce((total, rect) => {
          const progress = (innerHeight - rect.top) / (innerHeight - parseFloat(stack.style.getPropertyValue('--project-stack-top')))
          return total + Math.max(0, Math.min(1, progress))
        }, 0)
        const scale = 1 - 0.04 * covered
        const visible = Math.max(0, next.top - bounds[index].top) / scale
        card.style.setProperty('--project-scale', String(scale))
        card.style.setProperty('--project-overlap', `${Math.max(0, card.offsetHeight - visible)}px`)
      })
    }
    const onScroll = () => {
      if (stacking && !frame) frame = requestAnimationFrame(updateOverlap)
    }
    const measure = () => {
      const top = (navbar?.getBoundingClientRect().height ?? 0) + 12
      const available = document.documentElement.clientHeight - top - 16
      stack.style.setProperty('--project-stack-top', `${top}px`)
      cards.forEach((card, index) => card.style.setProperty('--stack-offset', `${index * 18}px`))
      stacking = desktopMotion.matches && cards.every((card, index) => card.clientHeight + index * 18 <= available)
      stack.classList.toggle('project-stack--fits', stacking)
      onScroll()
    }
    const observer = new ResizeObserver(measure)
    cards.forEach(card => observer.observe(card))
    if (navbar) observer.observe(navbar)
    window.addEventListener('resize', measure)
    desktopMotion.addEventListener('change', measure)
    window.addEventListener('scroll', onScroll, { passive: true })
    measure()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      desktopMotion.removeEventListener('change', measure)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
    }
  }, [children])
  return <div ref={ref} className="project-stack">{children}</div>
}
