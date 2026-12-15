import { GraduationCap, Briefcase, Award, Target } from 'lucide-react'
import { about } from '../data/content.js'
import Reveal from './Reveal.jsx'

export default function About() {
  const { education: edu } = about
  return (
    <section id="about" className="section">
      <Reveal><h2 className="heading">About me</h2></Reveal>
      <Reveal delay={0.05}><p className="mt-4 max-w-2xl text-white/70">{about.summary}</p></Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <Reveal>
          <div className="glass h-full p-6">
            <div className="flex items-center gap-3"><GraduationCap className="text-electric-soft" /><h3 className="font-display text-lg font-semibold">Education</h3></div>
            <p className="mt-4 font-medium">{edu.degree}</p>
            <p className="text-white/65">{edu.school}</p>
            <p className="mt-3 inline-block rounded-lg bg-electric/15 px-3 py-1 text-sm text-electric-soft">CGPA: {edu.cgpa}</p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="glass h-full p-6">
            <div className="flex items-center gap-3"><Target className="text-electric-soft" /><h3 className="font-display text-lg font-semibold">Career objective</h3></div>
            <p className="mt-4 leading-relaxed text-white/70">{about.objective}</p>
          </div>
        </Reveal>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Reveal>
          <div className="glass h-full p-6">
            <div className="flex items-center gap-3"><Briefcase className="text-electric-soft" /><h3 className="font-display text-lg font-semibold">Internships</h3></div>
            <ol className="mt-5 space-y-5 border-l border-white/10 pl-5">
              {about.internships.map((x) => (
                <li key={x.company} className="relative">
                  <span aria-hidden className="absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full bg-electric shadow-glow" />
                  <p className="font-medium">{x.company}</p>
                  <p className="text-sm text-white/60">{x.place}</p>
                  {x.details && <p className="mt-1 text-sm text-white/70">{x.details}</p>}
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="glass h-full p-6">
            <div className="flex items-center gap-3"><Award className="text-electric-soft" /><h3 className="font-display text-lg font-semibold">Certifications</h3></div>
            <ul className="mt-5 space-y-4">
              {about.certifications.map((c) => (
                <li key={c.title}>
                  <p className="font-medium">{c.title}</p>
                  {c.note && <p className="text-sm text-electric-soft">{c.note}</p>}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
