export default function Footer() {
  return (
    <footer className="py-12 px-8 md:px-28 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/10">
      <p className="text-muted-foreground text-sm">
        © 2026 COCO. All rights reserved.
      </p>
      <div className="flex items-center gap-6">
        {['Privacy', 'Terms', 'Contact'].map((link) => (
          <a
            key={link}
            href="#"
            className="text-muted-foreground text-sm hover:text-white transition-colors duration-200"
          >
            {link}
          </a>
        ))}
      </div>
    </footer>
  )
}
