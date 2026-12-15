import { useState } from 'react'
import { Mail, Github, Linkedin, MapPin, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { site } from '../data/content.js'
import Reveal from './Reveal.jsx'

const env = import.meta.env
const emailConfigured = Boolean(env.VITE_EMAILJS_SERVICE_ID && env.VITE_EMAILJS_TEMPLATE_ID && env.VITE_EMAILJS_PUBLIC_KEY)
const empty = { name: '', email: '', subject: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Enter a subject (at least 3 characters).'
  if (v.message.trim().length < 10) e.message = 'Write a message of at least 10 characters.'
  return e
}

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error | unconfigured
  const [errorText, setErrorText] = useState('')

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(values.subject || 'Portfolio enquiry')}&body=${encodeURIComponent(`${values.message}\n\nFrom: ${values.name} (${values.email})`)}`
  const set = (k) => (e) => setValues({ ...values, [k]: e.target.value })

  async function onSubmit(e) {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) return
    if (!emailConfigured) return setStatus('unconfigured')
    setStatus('sending')
    try {
      const emailjs = (await import('@emailjs/browser')).default
      await emailjs.send(
        env.VITE_EMAILJS_SERVICE_ID,
        env.VITE_EMAILJS_TEMPLATE_ID,
        { from_name: values.name, reply_to: values.email, subject: values.subject, message: values.message },
        { publicKey: env.VITE_EMAILJS_PUBLIC_KEY }
      )
      setStatus('success')
      setValues(empty)
    } catch (err) {
      console.error('EmailJS error:', err)
      setErrorText(`${err?.status || ''} ${err?.text || err?.message || ''}`)
      setStatus('error')
    }
  }

  const field = ({ id, label, type = 'text', area }) => (
    <div key={id}>
      <label htmlFor={id} className="mb-1.5 block text-sm text-white/75">{label}</label>
      {area ? (
        <textarea id={id} rows={5} value={values[id]} onChange={set(id)} className="field" aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `${id}-err` : undefined} />
      ) : (
        <input id={id} type={type} value={values[id]} onChange={set(id)} className="field" aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `${id}-err` : undefined} />
      )}
      {errors[id] && <p id={`${id}-err`} className="mt-1 text-xs text-red-300">{errors[id]}</p>}
    </div>
  )

  const info = [
    { icon: Mail, label: site.email, href: `mailto:${site.email}` },
    { icon: Linkedin, label: 'LinkedIn', href: site.linkedin },
    { icon: Github, label: 'GitHub', href: site.github },
    { icon: MapPin, label: site.location },
  ]

  return (
    <section id="contact" className="section">
      <Reveal><h2 className="heading">Contact</h2></Reveal>
      <Reveal delay={0.05}><p className="mt-4 max-w-xl text-white/70">I am open to Frontend and Software Developer roles. Send a message and I will reply by email.</p></Reveal>
      <div className="mt-10 grid gap-8 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <ul className="glass space-y-5 p-6">
            {info.map(({ icon: Icon, label, href }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-electric/15 text-electric-soft"><Icon size={18} /></span>
                {href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="break-all text-white/85 hover:text-white">{label}</a> : <span className="text-white/85">{label}</span>}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08}>
          <form onSubmit={onSubmit} noValidate className="glass space-y-4 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {field({ id: 'name', label: 'Name' })}
              {field({ id: 'email', label: 'Email', type: 'email' })}
            </div>
            {field({ id: 'subject', label: 'Subject' })}
            {field({ id: 'message', label: 'Message', area: true })}
            <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-60">
              {status === 'sending' ? <><Loader2 size={16} className="animate-spin" />Sending</> : <><Send size={16} />Send Message</>}
            </button>
            <div role="status" aria-live="polite">
              {status === 'success' && <p className="flex items-center gap-2 text-sm text-emerald-300"><CheckCircle2 size={16} />Message sent. I will reply to your email soon.</p>}
              {status === 'error' && <p className="flex items-center gap-2 text-sm text-red-300"><AlertCircle size={16} />The message could not be sent. Check your connection and try again, or <a className="underline" href={mailto}>email me directly</a>.
              {errorText && <span className="block text-xs opacity-80">Reason: {errorText}</span>}</p>}
              {status === 'unconfigured' && (
                <p className="flex items-start gap-2 text-sm text-amber-300"><AlertCircle size={16} className="mt-0.5 shrink-0" />
                  <span>The contact form is not connected yet (EmailJS keys missing). <a className="underline" href={mailto}>Send this message with your email app</a> instead.</span></p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}