import { useState } from 'react'
import { motion } from 'framer-motion'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_120549_0cd82c36-56b3-4dd9-b190-069cfc3a623f.mp4'

const AVATARS = [
  '/avatars/avatar-1.svg',
  '/avatars/avatar-2.svg',
  '/avatars/avatar-3.svg',
]

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.6, delay, ease: 'easeOut' as const },
})

export default function HeroSection() {
  const [email, setEmail] = useState('')

  return (
    <section className="relative w-full h-screen overflow-hidden flex flex-col">
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Bottom gradient fade to black */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-background to-transparent z-[1]" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center pt-28 md:pt-32 px-4 w-full">
        {/* Avatar row */}
        <motion.div className="flex items-center gap-3 mb-8" {...fadeUp(0)}>
          <div className="flex -space-x-2">
            {AVATARS.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Subscriber ${i + 1}`}
                className="w-8 h-8 rounded-full border-2 border-background object-cover bg-secondary"
              />
            ))}
          </div>
          <span className="text-muted-foreground text-sm">
            7,000+ people already subscribed
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-2px] text-white max-w-5xl leading-[1.05]"
          {...fadeUp(0.1)}
        >
          Get{' '}
          <span className="font-serif italic font-normal">Inspired</span>
          {' '}with COCO
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg mt-6 max-w-2xl leading-relaxed"
          style={{ color: 'hsl(var(--hero-subtitle))' }}
          {...fadeUp(0.2)}
        >
          Join our feed for meaningful updates, news around technology and a
          shared journey toward depth and direction.
        </motion.p>

        {/* Email subscribe form */}
        <motion.div className="mt-10 w-full max-w-lg px-4" {...fadeUp(0.3)}>
          <div className="liquid-glass rounded-full p-2 flex items-center gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address..."
              className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-white/40 px-4 text-sm min-w-0"
            />
            <motion.button
              className="bg-white text-black rounded-full px-8 py-3 text-sm font-medium whitespace-nowrap cursor-pointer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              SUBSCRIBE
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
