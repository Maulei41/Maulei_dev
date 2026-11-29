import { useRef, useState, useEffect, useCallback } from 'react'
import Container from '../components/layout/Container'
import SectionLabel from '../components/ui/SectionLabel'
import Card from '../components/ui/Card'
import Tag from '../components/ui/Tag'
import ScrollReveal from '../components/ui/ScrollReveal'
import { useMediaQuery } from '../components/ui/useMediaQuery'
import { projects } from '../data/projects'
import { ArrowUpRight } from '@phosphor-icons/react/dist/icons/ArrowUpRight'
import { CaretLeft } from '@phosphor-icons/react/dist/icons/CaretLeft'
import { CaretRight } from '@phosphor-icons/react/dist/icons/CaretRight'
import { Pause } from '@phosphor-icons/react/dist/icons/Pause'
import { Play } from '@phosphor-icons/react/dist/icons/Play'

const AUTO_ADVANCE_MS = 4000

type ProjectEntry = (typeof projects)[number]

// `period` is optional on the project data, so render the date line only when present
function PeriodLine({ project }: { project: ProjectEntry }) {
  if (!('period' in project)) return null
  const period = project.period
  if (typeof period !== 'string' || period.trim() === '') return null

  return (
    <p className="font-mono text-[0.7rem] tracking-[0.02em] text-[#6e6e73] mb-1">
      {period}
    </p>
  )
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  // Auto-play yields to the reader: it stops on manual pause, on hover, on
  // keyboard focus, when the section scrolls out of view, and whenever the
  // user asks for reduced motion.
  const autoPlayPaused =
    isPaused || isHovered || isFocused || !isVisible || reduceMotion

  // Mutable refs so the animation tick always reads current values
  const activeIndexRef = useRef(activeIndex)
  const autoPlayPausedRef = useRef(autoPlayPaused)
  const progressRef = useRef(0)
  const lastTickRef = useRef(0)
  const advancingRef = useRef(false)
  activeIndexRef.current = activeIndex
  autoPlayPausedRef.current = autoPlayPaused

  // Scroll a card into the centre of the track.
  // offsetLeft is relative to the track (its offsetParent), i.e. already in
  // scroll-content coordinates — no body offset needs to be subtracted.
  const scrollCardIntoView = useCallback(
    (el: HTMLDivElement, index: number, instant = false) => {
      const card = el.children[index] as HTMLElement | undefined
      if (!card) return
      const targetScroll = card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2
      el.scrollTo({ left: targetScroll, behavior: instant || reduceMotion ? 'auto' : 'smooth' })
    },
    [reduceMotion]
  )

  // Pause auto-play while the section is off screen
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.15 }
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  // Detect manual scroll → update active index & reset progress
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    const onScroll = () => {
      // Ignore intermediate scroll events during programmatic auto-advance
      if (advancingRef.current) return

      // Find the card closest to viewport center.
      // The track is `position: relative`, so child.offsetLeft is measured inside
      // the scroll area and matches the scrollLeft-based view center.
      const viewCenter = el.scrollLeft + el.clientWidth / 2
      let closest = 0
      let minDist = Infinity
      for (let i = 0; i < el.children.length; i++) {
        const child = el.children[i] as HTMLElement
        const cardCenter = child.offsetLeft + child.offsetWidth / 2
        const dist = Math.abs(cardCenter - viewCenter)
        if (dist < minDist) {
          minDist = dist
          closest = i
        }
      }
      const clamped = Math.min(closest, projects.length - 1)
      if (clamped !== activeIndexRef.current) {
        activeIndexRef.current = clamped
        setActiveIndex(clamped)
        progressRef.current = 0
        setProgress(0)
      }
    }

    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  // requestAnimationFrame loop for smooth auto-advance progress
  useEffect(() => {
    let rafId: number

    const tick = (now: number) => {
      // Don't accumulate progress while a programmatic advance is in flight
      if (lastTickRef.current > 0 && !autoPlayPausedRef.current && !advancingRef.current) {
        const delta = Math.min(now - lastTickRef.current, AUTO_ADVANCE_MS)
        progressRef.current += delta / AUTO_ADVANCE_MS

        if (progressRef.current >= 1) {
          advancingRef.current = true
          const nextIdx = (activeIndexRef.current + 1) % projects.length
          const el = scrollRef.current
          if (el) {
            // Wrapping past the last card jumps instead of sliding all the
            // way back across the whole track.
            scrollCardIntoView(el, nextIdx, nextIdx === 0)

            const onScrollEnd = () => {
              advancingRef.current = false
              el.removeEventListener('scrollend', onScrollEnd)
            }
            el.addEventListener('scrollend', onScrollEnd, { once: true })
            // Safety fallback — if scrollend doesn't fire, release after 1000ms
            setTimeout(() => {
              el.removeEventListener('scrollend', onScrollEnd)
              advancingRef.current = false
            }, 1000)
          }
          activeIndexRef.current = nextIdx
          setActiveIndex(nextIdx)
          progressRef.current = 0
          setProgress(0)
        } else {
          setProgress(progressRef.current)
        }
      }

      lastTickRef.current = now
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [scrollCardIntoView])

  /* Move to a card by index, wrapping around either end. A jump of more than
     one card (i.e. wrapping) is instant so the track never slides backwards
     through every card. */
  const goTo = useCallback(
    (index: number) => {
      const el = scrollRef.current
      if (!el) return
      const wrapped = (index + projects.length) % projects.length
      const instant = Math.abs(wrapped - activeIndexRef.current) > 1
      scrollCardIntoView(el, wrapped, instant)
      activeIndexRef.current = wrapped
      setActiveIndex(wrapped)
      progressRef.current = 0
      setProgress(0)
    },
    [scrollCardIntoView]
  )

  const scrollToIndex = (index: number) => {
    goTo(index)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goTo(activeIndexRef.current - 1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      goTo(activeIndexRef.current + 1)
    }
  }

  const togglePause = () => setIsPaused((p) => !p)

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section-apple bg-[#f5f5f7] overflow-x-clip"
      onKeyDown={handleKeyDown}
    >
      <Container>
        <ScrollReveal>
          <SectionLabel>Projects</SectionLabel>
          <h2 className="font-display font-semibold text-[clamp(1.8rem,3.5vw,2.8rem)] lg:text-[48px] leading-[1.08] tracking-[-0.01em] lg:tracking-[-0.144px] text-[#1d1d1f]">
            Things I&apos;ve built
          </h2>
        </ScrollReveal>

        <div className="mt-12">
          {/* Carousel track — full-bleed so neighbouring cards are clipped by the
              viewport edge instead of the content column. `relative` makes the track
              the offsetParent, so card.offsetLeft is measured inside the scroll area. */}
          <div
            ref={scrollRef}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Projects"
            className="hide-scrollbar carousel-fade relative flex w-screen ml-[calc(50%_-_50vw)] overflow-x-auto gap-5 pb-4 pl-[calc(50vw_-_42.5vw)] pr-[calc(50vw_-_42.5vw)] sm:pl-[calc(50vw_-_170px)] sm:pr-[calc(50vw_-_170px)] md:pl-[calc(50vw_-_190px)] md:pr-[calc(50vw_-_190px)] lg:pl-[calc(50vw_-_210px)] lg:pr-[calc(50vw_-_210px)]"
            style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}
          >
            {projects.map((project) => (
              <div
                key={project.id}
                className="flex-shrink-0 w-[85vw] sm:w-[340px] md:w-[380px] lg:w-[420px]"
                style={{ scrollSnapAlign: 'center' }}
                /* Auto-play yields only while the pointer is actually over a
                   card — not over the heading, the whitespace or the controls.
                   Focus counts the same way: only focus inside a card pauses,
                   so clicking a control does not strand the carousel paused. */
                onPointerEnter={() => setIsHovered(true)}
                onPointerLeave={() => setIsHovered(false)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
              >
                <Card hoverable className="flex flex-col h-full">
                  <h3 className="font-body text-[1rem] lg:text-[17px] font-semibold leading-[1.24] tracking-[-0.02em] lg:tracking-[-0.374px] text-[#1d1d1f] mb-1">
                    {project.title}
                  </h3>
                  <PeriodLine project={project} />
                  <p className="font-mono text-[0.7rem] tracking-[0.02em] text-[#6e6e73] mb-4">
                    {project.description}
                  </p>
                  <p className="text-[0.9rem] leading-[1.6] text-[#1d1d1f] flex-1">
                    {project.longDescription.length > 150
                      ? project.longDescription.slice(0, 150) + '…'
                      : project.longDescription}
                  </p>
                  <div className="flex flex-wrap gap-[6px] mt-5">
                    {project.technologies.map((tech) => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-5">
                    <div>
                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-[6px] text-[14px] font-[500] text-[#0071e3] no-underline hover:text-[#0066cc] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#0071e3] focus-visible:outline-offset-2"
                        >
                          View project
                          <ArrowUpRight size={16} weight="bold" />
                        </a>
                      ) : null}
                    </div>
                    <div>
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-[6px] text-[14px] font-[500] text-[#0071e3] no-underline hover:text-[#0066cc] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#0071e3] focus-visible:outline-offset-2"
                        >
                          Live
                          <ArrowUpRight size={16} weight="bold" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>

        </div>

        {/* Apple Progressive Page Indicator – dark frosted glass */}
        <div className="flex justify-center mt-6">
          <div className="glass-pill-dark inline-flex items-center gap-2.5 px-4 py-2.5">
            {/* Previous – circular frosted glass button */}
            <button
              onClick={() => goTo(activeIndex - 1)}
              className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/70 hover:bg-white/20 hover:text-white transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2997ff] focus-visible:outline-offset-2"
              aria-label="Previous project"
            >
              <CaretLeft size={14} weight="bold" />
            </button>

            {projects.map((_, i) => (
              <button
                key={i}
                onClick={() => scrollToIndex(i)}
                className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2997ff] focus-visible:outline-offset-2 rounded-full"
                aria-label={`Go to project ${i + 1}`}
                aria-current={i === activeIndex ? 'true' : undefined}
              >
                {i === activeIndex ? (
                  reduceMotion ? (
                    /* Reduced motion: a solid pill, no animated fill */
                    <div className="w-[48px] h-[8px] rounded-full bg-white/70" />
                  ) : (
                    /* Active: capsule with animated progress fill */
                    <div className="relative w-[48px] h-[8px] rounded-full overflow-hidden">
                      <div className="absolute inset-0 rounded-full bg-white/35" />
                      <div
                        className="absolute inset-0 rounded-full bg-white origin-left will-change-transform"
                        style={{ transform: `scaleX(${progress})` }}
                      />
                    </div>
                  )
                ) : (
                  /* Inactive (dim) or visited (brighter) circular dot */
                  <div
                    className="rounded-full transition-colors duration-500"
                    style={{
                      width: '8px',
                      height: '8px',
                      backgroundColor:
                        i < activeIndex
                          ? 'rgba(255,255,255,0.7)'   // visited
                          : 'rgba(255,255,255,0.35)',  // upcoming
                    }}
                  />
                )}
              </button>
            ))}

            {/* Next – circular frosted glass button */}
            <button
              onClick={() => goTo(activeIndex + 1)}
              className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/70 hover:bg-white/20 hover:text-white transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2997ff] focus-visible:outline-offset-2"
              aria-label="Next project"
            >
              <CaretRight size={14} weight="bold" />
            </button>

            {/* Divider */}
            {!reduceMotion ? <div className="w-px h-5 bg-white/10 mx-1" /> : null}

            {/* Pause / Play – circular frosted glass button.
                Hidden under reduced motion, where auto-play never runs. */}
            {!reduceMotion ? (
              <button
                onClick={togglePause}
                className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/70 hover:bg-white/20 hover:text-white transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2997ff] focus-visible:outline-offset-2"
                aria-label={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
              >
                {isPaused ? <Play size={14} weight="fill" /> : <Pause size={14} weight="fill" />}
              </button>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  )
}
