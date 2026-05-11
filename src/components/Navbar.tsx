import { Globe, Rss, AtSign } from 'lucide-react'

const NAV_LINKS = ['Home', 'How It Works', 'Philosophy', 'Use Cases']

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-28 py-4">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="relative flex items-center justify-center w-7 h-7 rounded-full border-2 border-white/60 flex-shrink-0">
          <div className="w-3 h-3 rounded-full border border-white/60" />
        </div>
        <span className="font-bold text-white text-base">COCO</span>
      </div>

      {/* Nav links — center-left */}
      <div className="hidden md:flex items-center text-sm">
        {NAV_LINKS.map((link, i) => (
          <span key={link} className="flex items-center">
            {i > 0 && (
              <span className="text-muted-foreground mx-3 select-none text-xs">•</span>
            )}
            <a
              href="#"
              className="text-muted-foreground hover:text-white transition-colors duration-200"
            >
              {link}
            </a>
          </span>
        ))}
      </div>

      {/* Social icons */}
      <div className="flex items-center gap-2">
        {([Globe, Rss, AtSign] as const).map((Icon, i) => (
          <button
            key={i}
            className="liquid-glass w-10 h-10 rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-white/10 transition-colors"
          >
            <Icon size={15} />
          </button>
        ))}
      </div>
    </nav>
  )
}
