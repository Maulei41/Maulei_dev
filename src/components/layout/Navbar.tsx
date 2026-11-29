import { useState, useEffect, useCallback, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { useMediaQuery } from '../ui/useMediaQuery'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Work', href: '#work' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

/* ─── Variants ─── */

const backdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
}

const deckVariants: Variants = {
  hidden: { opacity: 0, scale: 0.88, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 350,
      damping: 28,
      mass: 0.8,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    y: 14,
    transition: { duration: 0.18, ease: 'easeIn' },
  },
}

const listVariants: Variants = {
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.08 },
  },
  exit: {
    transition: { staggerChildren: 0.03, staggerDirection: -1 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 400, damping: 24 },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.15 },
  },
}

/* ─── Animated hamburger / close icon ─── */
/* Uses <motion.div> bars with CSS transforms instead of SVG path
   morphing. GPU-accelerated, avoids expensive SVG path interpolation. */

function MenuToggle({ open }: { open: boolean }) {
  const spring = { type: 'spring' as const, stiffness: 400, damping: 24 }

  return (
    <div className="relative w-5 h-5" aria-hidden="true">
      {/* Top bar → rotates 45° down to form X */}
      <motion.span
        className="absolute left-[2px] top-[3px] w-4 h-[2px] bg-current rounded-full origin-center"
        animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
        transition={spring}
      />
      {/* Middle bar → fades out */}
      <motion.span
        className="absolute left-[2px] top-[9px] w-4 h-[2px] bg-current rounded-full origin-center"
        animate={open ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.12 }}
      />
      {/* Bottom bar → rotates -45° up to form X */}
      <motion.span
        className="absolute left-[2px] top-[15px] w-4 h-[2px] bg-current rounded-full origin-center"
        animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
        transition={spring}
      />
    </div>
  )
}

/* ─── Component ─── */

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  const navRef = useRef<HTMLElement>(null)
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  // Track which section is currently in view
  useEffect(() => {
    const ids = navItems.map((item) => item.href.slice(1))
    const observers: IntersectionObserver[] = []
    const lastHref = navItems[navItems.length - 1].href
    const intersecting = new Set<string>()

    const pickLowest = () => {
      let lowest = -1
      let lowestId = ''
      intersecting.forEach((id) => {
        const idx = ids.indexOf(id)
        if (idx > lowest) {
          lowest = idx
          lowestId = id
        }
      })
      if (lowestId) {
        setActiveSection(`#${lowestId}`)
      }
    }

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              intersecting.add(id)
            } else {
              intersecting.delete(id)
            }
          })
          pickLowest()
        },
        { threshold: 0.3, rootMargin: '-80px 0px -40% 0px' }
      )

      observer.observe(el)
      observers.push(observer)
    })

    // Bottom sentinel — when the user reaches the page end,
    // highlight the last nav item
    const sentinel = document.getElementById('nav-sentinel')
    if (sentinel) {
      const sentinelObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(lastHref)
            }
          })
        },
        { threshold: 0, rootMargin: '0px' }
      )
      sentinelObserver.observe(sentinel)
      observers.push(sentinelObserver)
    }

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const close = useCallback(() => setOpen(false), [])

  const handleNavClick = useCallback(
    (e: React.MouseEvent, href: string) => {
      e.preventDefault()
      close()
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    },
    [close]
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, close])

  /* ─── Liquid slosh ──────────────────────────────────────────
     The pill lags behind the page and springs back to rest, driven
     by scroll velocity. Transform only (translate plus a couple of
     degrees of rotation), so nothing that triggers layout is ever
     animated. The centring translate lives in the same transform
     string so the two compose instead of fighting each other. */

  useEffect(() => {
    const el = navRef.current
    if (!el) return

    const rest = 'translateX(-50%)'

    if (reduceMotion) {
      el.style.transform = rest
      return
    }

    let raf = 0
    let running = false
    let lastY = window.scrollY
    let velocity = 0
    let offset = 0
    let rotation = 0

    const clamp = (value: number, min: number, max: number) =>
      Math.min(max, Math.max(min, value))

    const tick = () => {
      // The mobile deck owns the surface while it is open.
      if (open) {
        velocity = 0
        offset = 0
        rotation = 0
        el.style.transform = rest
        running = false
        return
      }

      const targetOffset = clamp(-velocity * 0.8, -14, 14)
      const targetRotation = clamp(-velocity * 0.14, -2.4, 2.4)

      offset += (targetOffset - offset) * 0.18
      rotation += (targetRotation - rotation) * 0.18
      velocity *= 0.72

      el.style.transform = `${rest} translateX(${offset.toFixed(2)}px) rotate(${rotation.toFixed(2)}deg)`

      const settled =
        Math.abs(offset) < 0.05 &&
        Math.abs(rotation) < 0.02 &&
        Math.abs(velocity) < 0.05

      if (settled) {
        offset = 0
        rotation = 0
        velocity = 0
        el.style.transform = rest
        running = false
        return
      }

      raf = requestAnimationFrame(tick)
    }

    const onScroll = () => {
      const y = window.scrollY
      const delta = y - lastY
      lastY = y
      if (open) return

      velocity = velocity * 0.5 + delta * 0.5
      if (!running) {
        running = true
        raf = requestAnimationFrame(tick)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
      el.style.transform = rest
    }
  }, [reduceMotion, open])

  return (
    <>
      <style>{`
        body {
          padding-bottom: 120px;
          background: #0a0a0a;
        }
        html { background: #0a0a0a; }
      `}</style>

      {/* Refraction filter for the liquid glass layers.
          Progressive enhancement: where backdrop-filter: url() is not
          supported the layer simply renders as plain glass. */}
      <svg className="absolute h-0 w-0 overflow-hidden" aria-hidden="true" focusable="false">
        <defs>
          <filter
            id="liquid-refract"
            x="-25%"
            y="-25%"
            width="150%"
            height="150%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.008 0.018"
              numOctaves="2"
              seed="4"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="1.2" result="soft" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="soft"
              scale="8"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="nav-backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[998] bg-black/30 md:hidden"
            onClick={close}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Mobile deck */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="nav-deck"
            variants={deckVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="liquid-glass fixed bottom-[90px] left-1/2 -translate-x-1/2 z-[999] flex flex-col min-w-[220px] rounded-2xl overflow-hidden"
          >
            {/* Refraction layer */}
            <div className="liquid-glass__refract" aria-hidden="true" />

            {/* Travelling specular sheen */}
            <div className="liquid-glass__sheen" aria-hidden="true" />

            <motion.div
              variants={listVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative z-[2] flex flex-col p-2 gap-[2px]"
            >
              {navItems.map((item) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  variants={itemVariants}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative block px-4 py-[10px] text-center text-[14px] font-[500] no-underline rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#2997ff] focus-visible:outline-offset-2 ${
                    activeSection === item.href
                      ? 'liquid-lens text-white'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom pill nav */}
      <nav
        ref={navRef}
        role="navigation"
        aria-label="Main"
        className="liquid-glass fixed bottom-7 left-1/2 z-[1000] flex items-center gap-5 px-6 py-[10px] rounded-full"
        style={{ transform: 'translateX(-50%)' }}
      >
        {/* Refraction layer */}
        <div className="liquid-glass__refract" aria-hidden="true" />

        {/* Travelling specular sheen */}
        <div className="liquid-glass__sheen" aria-hidden="true" />

        {/* Outer ambient glow */}
        <div className="liquid-glass__halo" aria-hidden="true" />

        {/* Logo */}
        <a
          href="#hero"
          className="relative z-[2] flex items-center shrink-0 no-underline text-white font-display font-semibold text-sm tracking-tight"
        >
          Li Ho Yin
        </a>

        {/* Desktop links */}
        <ul className="relative z-[2] hidden md:flex items-center gap-1 list-none m-0 p-0">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`block px-[14px] py-2 text-[13px] font-[500] tracking-[-0.01em] no-underline rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#2997ff] focus-visible:outline-offset-2 ${
                  activeSection === item.href
                    ? 'liquid-lens text-white'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle with animated SVG */}
        <motion.button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          animate={open ? 'open' : 'closed'}
          initial="closed"
          className="relative z-[2] flex md:hidden items-center justify-center bg-transparent border-none text-white/70 cursor-pointer w-9 h-9 rounded-full hover:bg-white/10 transition-colors duration-200"
        >
          <MenuToggle open={open} />
        </motion.button>
      </nav>
    </>
  )
}
