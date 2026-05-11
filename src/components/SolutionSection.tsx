import { motion } from 'framer-motion'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_125119_8e5ae31c-0021-4396-bc08-f7aebeb877a2.mp4'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.6, delay, ease: 'easeOut' as const },
})

const FEATURES = [
  {
    title: 'Curated Feed',
    description:
      'Algorithmically-light curation that surfaces newsletters and stories genuinely aligned with your interests — not just your clicks.',
  },
  {
    title: 'Writer Tools',
    description:
      'A focused editor with subscriber analytics, growth insights, and smart distribution controls built for serious writers.',
  },
  {
    title: 'Community',
    description:
      'Comment threads, reading groups, and collaborative spaces that turn passive readers into an active community.',
  },
  {
    title: 'Distribution',
    description:
      'Cross-platform publishing that gets your content in front of the right people — every single time.',
  },
]

export default function SolutionSection() {
  return (
    <section className="px-4 md:px-28 py-32 md:py-44 border-t border-white/10">
      {/* Section label */}
      <motion.p
        className="text-xs tracking-[3px] uppercase text-muted-foreground mb-6"
        {...fadeUp(0)}
      >
        SOLUTION
      </motion.p>

      {/* Heading */}
      <motion.h2
        className="text-4xl md:text-6xl font-medium tracking-[-2px] text-white mb-14 max-w-2xl leading-[1.1]"
        {...fadeUp(0.1)}
      >
        The platform for{' '}
        <span className="font-serif italic font-normal">meaningful</span>
        {' '}content
      </motion.h2>

      {/* Video */}
      <motion.div className="mb-16" {...fadeUp(0.2)}>
        <video
          className="w-full rounded-2xl object-cover"
          style={{ aspectRatio: '3 / 1' }}
          src={VIDEO_URL}
          autoPlay
          loop
          muted
          playsInline
        />
      </motion.div>

      {/* Feature grid */}
      <div className="grid md:grid-cols-4 gap-8">
        {FEATURES.map((feature, i) => (
          <motion.div key={feature.title} {...fadeUp(0.1 + i * 0.1)}>
            <p className="font-semibold text-base text-white mb-2">{feature.title}</p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
