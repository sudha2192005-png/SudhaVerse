import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import { projects } from '../data/content.js'
import Reveal from './Reveal.jsx'

function Thumb({ p }) {
  if (p.image) return <img src={p.image} alt={`${p.name} screenshot`} className="h-44 w-full object-cover" />
  const initials = p.name.split(/[\s:]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('')
  return (
    <div className="grid h-44 place-items-center bg-gradient-to-br from-electric/30 via-navy-800 to-navy-900" role="img" aria-label={`${p.name} illustration placeholder`}>
      <span className="font-display text-4xl font-bold text-white/80">{initials}</span>
    </div>
  )
}

function LinkBtn({ href, icon: Icon, label, name }) {
  const base = 'btn !py-2 flex-1 text-xs'
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" aria-label={`${label} for ${name}`} className={`${base} border border-white/15 hover:border-electric-soft hover:bg-white/5`}><Icon size={15} />{label}</a>
  ) : (
    <button type="button" disabled title="Link not added yet" aria-label={`${label} for ${name} (not added yet)`} className={`${base} cursor-not-allowed border border-dashed border-white/15 text-white/35`}><Icon size={15} />{label}</button>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <Reveal><h2 className="heading">Projects</h2></Reveal>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={(i % 2) * 0.08}>
            <motion.article whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }} className="glass group flex h-full flex-col overflow-hidden hover:border-electric/50 hover:shadow-glow">
              <Thumb p={p} />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-lg font-semibold">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{p.description}</p>
                <div className="mt-4">
                  <p className="text-xs font-medium text-white/50">Technologies</p>
                  {p.tech.length ? (
                    <ul className="mt-2 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="rounded-md bg-electric/15 px-2 py-1 text-xs text-electric-soft">{t}</li>)}</ul>
                  ) : <p className="mt-1 text-sm text-white/40">Not added yet</p>}
                </div>
                <div className="mt-4">
                  <p className="text-xs font-medium text-white/50">Key features</p>
                  {p.features.length ? (
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-white/70">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                  ) : <p className="mt-1 text-sm text-white/40">Not added yet</p>}
                </div>
                <div className="mt-6 flex gap-3 pt-2">
                  <LinkBtn href={p.github} icon={Github} label="GitHub" name={p.name} />
                  <LinkBtn href={p.demo} icon={ExternalLink} label="Live Demo" name={p.name} />
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
