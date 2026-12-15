
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, Linkedin, Download } from 'lucide-react'
import { site } from '../data/content.js'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
}

export default function Home() {
  const [i, setI] = useState(0)

  useEffect(() => {
    const t = setInterval(
      () => setI((n) => (n + 1) % site.roles.length),
      2800
    )
    return () => clearInterval(t)
  }, [])

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      {/* Background animations */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-electric/25 blur-[110px]"
          animate={{ x: [0, 40, 0], y: [0, 24, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.div
          className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-sky-500/15 blur-[100px]"
          animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage:
              'radial-gradient(ellipse at center, black 30%, transparent 75%)'
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.3fr_1fr]">

        {/* Left content */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.h1
            variants={item}
            className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl"
          >
            Hi, I&apos;m {site.fullName}
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-3 h-10 font-display text-2xl font-medium text-electric-soft sm:text-3xl"
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
              >
                {site.roles[i]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            {site.intro}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap gap-3"
          >
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#projects"
              className="btn-primary"
            >
              View My Projects
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={site.resume}
              download
              className="btn-ghost"
            >
              <Download size={16} />
              Download Resume
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="btn-ghost"
            >
              Contact Me
            </motion.a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 flex gap-3"
          >
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 text-white/75 transition-colors hover:border-electric-soft hover:text-white"
            >
              <Github size={20} />
            </a>

            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 text-white/75 transition-colors hover:border-electric-soft hover:text-white"
            >
              <Linkedin size={20} />
            </a>
          </motion.div>
        </motion.div>

        {/* Right profile image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mx-auto"
        >
          <div className="rounded-full bg-gradient-to-br from-electric to-sky-400/20 p-[3px] shadow-glow">
            <div className="h-60 w-60 overflow-hidden rounded-full bg-navy-900 sm:h-72 sm:w-72">
              <img
                src="\profile.jpeg"
                alt="Sudha - Frontend Developer"
                className="h-full w-full rounded-full object-cover object-center"
              />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
