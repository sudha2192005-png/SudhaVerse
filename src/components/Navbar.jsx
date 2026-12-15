import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks, site } from '../data/content.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  const link = (id) =>
    `rounded-lg px-3 py-2 text-sm transition-colors ${active === id ? 'text-white bg-white/10' : 'text-white/65 hover:text-white'}`

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy-950/75 backdrop-blur-lg">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#home" className="font-display text-lg font-semibold tracking-tight">
          Sudha<span className="text-electric-soft">Verse</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} className={link(id)} aria-current={active === id ? 'page' : undefined}>{label}</a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="btn-primary hidden !py-2 md:inline-flex">Hire Me</a>
        <button
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-navy-950 md:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-4">
              {navLinks.map(({ id, label }) => (
                <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className={`block ${link(id)}`}>{label}</a></li>
              ))}
              <li><a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-2 w-full">Hire Me</a></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
      <span className="sr-only">{site.name}</span>
    </header>
  )
}
