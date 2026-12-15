import { motion } from 'framer-motion'
import { skills } from '../data/content.js'
import Reveal from './Reveal.jsx'

const list = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } }
const chip = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }

export default function Skills() {
  return (
    <section id="skills" className="section">
      <Reveal><h2 className="heading">Skills</h2></Reveal>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {skills.map((group, gi) => (
          <Reveal key={group.category} delay={gi * 0.06}>
            <div className="glass h-full p-6">
              <h3 className="font-display text-lg font-semibold">{group.category}</h3>
              <motion.ul variants={list} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-5 space-y-3">
                {group.items.map((s) => (
                  <motion.li key={s.name} variants={chip} className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                    <div className="flex items-center justify-between text-sm">
                      <span>{s.name}</span>
                      {s.level != null && <span className="text-electric-soft">{s.level}%</span>}
                    </div>
                    {s.level != null && (
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label={s.name} aria-valuenow={s.level} aria-valuemin={0} aria-valuemax={100}>
                        <motion.div className="h-full rounded-full bg-electric" initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: true }} transition={{ duration: 0.9 }} />
                      </div>
                    )}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
