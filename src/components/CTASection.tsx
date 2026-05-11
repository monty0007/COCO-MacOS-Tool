import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Hls from 'hls.js'

const HLS_URL =
  'https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.6, delay, ease: 'easeOut' as const },
})

export default function CTASection() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (Hls.isSupported()) {
      const hls = new Hls()
      hls.loadSource(HLS_URL)
      hls.attachMedia(video)
      return () => hls.destroy()
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Safari native HLS
      video.src = HLS_URL
    }
  }, [])

  return (
    <section className="relative py-32 md:py-44 border-t border-white/10 overflow-hidden">
      {/* HLS background video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/45 z-[1]" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        {/* Concentric circles logo */}
        <motion.div
          className="relative flex items-center justify-center w-10 h-10 rounded-full border-2 border-white/60 mb-10 flex-shrink-0"
          {...fadeUp(0)}
        >
          <div className="w-5 h-5 rounded-full border border-white/60" />
        </motion.div>

        {/* Heading */}
        <motion.h2
          className="text-5xl md:text-7xl font-medium tracking-[-2px] text-white mb-6 max-w-3xl leading-[1.05]"
          {...fadeUp(0.1)}
        >
          Start Your{' '}
          <span className="font-serif italic font-normal">Journey</span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          className="text-muted-foreground text-lg max-w-xl mb-12 leading-relaxed"
          {...fadeUp(0.2)}
        >
          Join thousands of curious minds discovering, sharing, and creating
          content that actually matters.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div className="flex items-center gap-4 flex-wrap justify-center" {...fadeUp(0.3)}>
          <button className="bg-white text-black rounded-lg px-8 py-3.5 font-medium cursor-pointer hover:bg-gray-200 transition-colors">
            Subscribe Now
          </button>
          <button className="liquid-glass rounded-lg px-8 py-3.5 text-white font-medium cursor-pointer">
            Start Writing
          </button>
        </motion.div>
      </div>
    </section>
  )
}
