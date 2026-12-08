import { motion } from 'framer-motion'
import { useEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../lib/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  distance?: number
  /** Reveal once on entering, or replay when scrolling back. */
  once?: boolean
  as?: 'div' | 'section' | 'header' | 'figure' | 'blockquote'
}

/** A slow, editorial entrance. No bounce, no attention-seeking. */
export function Reveal({
  children,
  className,
  delay = 0,
  distance = 34,
  once = true,
  as = 'div',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const element = ref.current
    if (!element || reduced) return

    const context = gsap.context(() => {
      gsap.from(element, {
        y: distance,
        opacity: 0,
        filter: 'blur(6px)',
        duration: 1.15,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 88%',
          once,
        },
      })
    }, element)

    return () => context.revert()
  }, [delay, distance, once, reduced])

  const MotionTag = motion[as] as typeof motion.div

  return (
    <MotionTag ref={ref} className={className}>
      {children}
    </MotionTag>
  )
}

interface WordsProps {
  text: string
  className?: string
  delay?: number
}

/**
 * Words rise out of their own mask. Typography as a film cut, not a fade.
 */
export function RevealWords({ text, className, delay = 0 }: WordsProps) {
  const reduced = useReducedMotion()
  const words = text.split(' ')

  if (reduced) return <span className={className}>{text}</span>

  return (
    <span className={className} aria-label={text}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          style={{
            display: 'inline-block',
            overflow: 'hidden',
            verticalAlign: 'bottom',
            paddingBottom: '0.16em',
            marginBottom: '-0.16em',
          }}
          aria-hidden="true"
        >
          <motion.span
            style={{ display: 'inline-block' }}
            initial={{ y: '110%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, margin: '-12% 0px' }}
            transition={{
              duration: 1.05,
              delay: delay + index * 0.055,
              ease: [0.22, 0.61, 0.24, 1],
            }}
          >
            {word}
            {index < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
