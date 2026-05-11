import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_132944_a0d124bb-eaa1-4082-aa30-2310efb42b4b.mp4'

const PARAGRAPH_1 = {
  text: "We're building a space where curiosity meets clarity — where readers find depth, writers find reach, and every newsletter becomes a conversation worth having.",
  highlights: ['curiosity', 'meets', 'clarity'],
}

const PARAGRAPH_2 = {
  text: 'A platform where content, community, and insight flow together — with less noise, less friction, and more meaning for everyone involved.',
  highlights: [] as string[],
}

interface RevealWordProps {
  word: string
  scrollYProgress: MotionValue<number>
  start: number
  end: number
  isHighlighted: boolean
}

function RevealWord({ word, scrollYProgress, start, end, isHighlighted }: RevealWordProps) {
  const opacity = useTransform(scrollYProgress, [start, end], [0.15, 1])

  return (
    <motion.span
      style={{
        opacity,
        color: isHighlighted
          ? 'hsl(var(--foreground))'
          : 'hsl(var(--hero-subtitle))',
      }}
      className="inline-block mr-[0.28em]"
    >
      {word}
    </motion.span>
  )
}

interface WordRevealProps {
  text: string
  highlights: string[]
  className?: string
}

function WordReveal({ text, highlights, className = '' }: WordRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.35'],
  })

  const words = text.split(' ')

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => {
        const wordStart = i / words.length
        const wordEnd = (i + 1) / words.length
        const cleanWord = word.replace(/[^a-zA-Z]/g, '').toLowerCase()
        const isHighlighted = highlights.includes(cleanWord)

        return (
          <RevealWord
            key={i}
            word={word}
            scrollYProgress={scrollYProgress}
            start={wordStart}
            end={wordEnd}
            isHighlighted={isHighlighted}
          />
        )
      })}
    </p>
  )
}

export default function MissionSection() {
  return (
    <section className="px-4 md:px-28 pt-0 pb-32 md:pb-44">
      {/* Mission video */}
      <div className="flex justify-center mb-20">
        <video
          className="w-full max-w-[800px] aspect-square object-cover rounded-3xl"
          src={VIDEO_URL}
          autoPlay
          loop
          muted
          playsInline
        />
      </div>

      {/* Scroll-driven word reveal */}
      <div className="max-w-5xl mx-auto">
        <WordReveal
          text={PARAGRAPH_1.text}
          highlights={PARAGRAPH_1.highlights}
          className="text-2xl md:text-4xl lg:text-5xl font-medium tracking-[-1px] leading-[1.25]"
        />
        <WordReveal
          text={PARAGRAPH_2.text}
          highlights={PARAGRAPH_2.highlights}
          className="text-xl md:text-2xl lg:text-3xl font-medium mt-10 leading-[1.35]"
        />
      </div>
    </section>
  )
}
