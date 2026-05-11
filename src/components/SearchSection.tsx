import { motion } from 'framer-motion'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.6, delay, ease: 'easeOut' as const },
})

const PLATFORMS = [
  {
    icon: '/icons/icon-chatgpt.svg',
    name: 'ChatGPT',
    description:
      'Conversational AI has become the new search engine, answering questions before you finish typing.',
  },
  {
    icon: '/icons/icon-perplexity.svg',
    name: 'Perplexity',
    description:
      'AI-powered research tools synthesize content from across the web into instant, cited answers.',
  },
  {
    icon: '/icons/icon-google.svg',
    name: 'Google AI',
    description:
      "Google's AI overviews now surface key information directly, bypassing traditional click-throughs.",
  },
]

export default function SearchSection() {
  return (
    <section className="text-center px-4 md:px-28 pt-52 md:pt-64 pb-6 md:pb-9">
      {/* Heading */}
      <motion.h2
        className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-2px] text-white leading-[1.05] mb-6"
        {...fadeUp(0)}
      >
        Search has{' '}
        <span className="font-serif italic font-normal">changed.</span>
        {' '}Have you?
      </motion.h2>

      {/* Subtitle */}
      <motion.p
        className="text-muted-foreground text-lg max-w-2xl mx-auto mb-24"
        {...fadeUp(0.1)}
      >
        The way people discover content has fundamentally shifted. AI answers
        questions directly — but thoughtful, original voices still cut through.
      </motion.p>

      {/* Platform cards */}
      <div className="grid md:grid-cols-3 gap-12 md:gap-8 mb-20">
        {PLATFORMS.map((platform, i) => (
          <motion.div
            key={platform.name}
            className="flex flex-col items-center gap-4"
            {...fadeUp(0.1 + i * 0.1)}
          >
            <div className="w-[200px] h-[200px] flex items-center justify-center">
              <img
                src={platform.icon}
                alt={platform.name}
                className="w-full h-full object-contain rounded-3xl"
              />
            </div>
            <p className="font-semibold text-base text-white">{platform.name}</p>
            <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
              {platform.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Bottom tagline */}
      <motion.p
        className="text-muted-foreground text-sm text-center"
        {...fadeUp(0.4)}
      >
        "If you don't answer the questions, someone else will."
      </motion.p>
    </section>
  )
}
