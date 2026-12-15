import { motion } from 'framer-motion'
import { Monitor, Server, Database, Wrench } from 'lucide-react'
import { skills } from '../data/content.js'
import Reveal from './Reveal.jsx'

// Full class names are written out so Tailwind keeps them in the build.
const styles = {
  Frontend: {
    icon: Monitor, text: 'text-sky-300', iconBg: 'bg-sky-400/15', dot: 'bg-sky-400',
    line: 'from-sky-400', hover: 'hover:border-sky-400/50 hover:shadow-[0_0_36px_-10px_rgba(56,189,248,0.7)]',
    bar: 'from-sky-400 to-blue-500',
  },
  Backend: {
    icon: Server, text: 'text-emerald-300', iconBg: 'bg-emerald-400/15', dot: 'bg-emerald-400',
    line: 'from-emerald-400', hover: 'hover:border-emerald-400/50 hover:shadow-[0_0_36px_-10px_rgba(52,211,153,0.7)]',
    bar: 'from-emerald-400 to-teal-500',
  },
  Database: {
    icon: Database, text: 'text-violet-300', iconBg: 'bg-violet-400/15', dot: 'bg-violet-400',
    line: 'from-violet-400', hover: 'hover:border-violet-400/50 hover:shadow-[0_0_36px_-10px_rgba(167,139,250,0.7)]',
    bar: 'from-violet-400 to-indigo-500',
  },
  Tools: {
    icon: Wrench, text: 'text-amber-300', iconBg: 'bg-amber-400/15', dot: 'bg-amber-400',
    line: 'from-amber-400', hover: 'hover:border-amber-400/50 hover:shadow-[0_0_36px_-10px_rgba(251,191,36,0.7)]',
    bar: 'from-amber-400 to-orange-500',
  },
}
const fallback = styles.Frontend

const list = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } }
const chip = {
  hidden: { opacity: 0, scale: 0.85, y: 12 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 18 } },
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <Reveal><h2 className="heading">Skills</h2></Reveal>
      <Reveal delay={0.05}>
        <p className="mt-4 max-w-2xl text-white/70">Technologies I use to build and ship web applications.</p>
      </Reveal>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {skills.map((group, gi) => {
          const s = styles[group.category] || fallback
          const Icon = s.icon
          return (
            <Reveal key={group.category} delay={gi * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className={`glass relative h-full overflow-hidden p-6 transition-all duration-300 ${s.hover}`}
              >
                <div aria-hidden className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${s.line} to-transparent`} />

                <div className="flex items-center gap-3">
                  <span className={`grid h-11 w-11 place-items-center rounded-xl ${s.iconBg} ${s.text}`}>
                    <Icon size={22} />
                  </span>
                  <h3 className="font-display text-lg font-semibold">{group.category}</h3>
                  <span className="ml-auto text-xs text-white/40">{group.items.length} skills</span>
                </div>

                <motion.ul
                  variants={list}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="mt-6 flex flex-wrap gap-3"
                >
                  {group.items.map((item) => (
                    <motion.li
                      key={item.name}
                      variants={chip}
                      whileHover={{ y: -3, scale: 1.05 }}
                      className={`rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition-colors hover:border-white/25 hover:bg-white/10 ${item.level != null ? 'w-full rounded-xl' : ''}`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex items-center gap-2">
                          <span className={`h-2 w-2 rounded-full ${s.dot}`} />
                          {item.name}
                        </span>
                        {item.level != null && <span className={s.text}>{item.level}%</span>}
                      </div>
                      {item.level != null && (
                        <div
                          className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"
                          role="progressbar" aria-label={item.name}
                          aria-valuenow={item.level} aria-valuemin={0} aria-valuemax={100}
                        >
                          <motion.div
                            className={`h-full rounded-full bg-gradient-to-r ${s.bar}`}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${item.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: 'easeOut' }}
                          />
                        </div>
                      )}
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}