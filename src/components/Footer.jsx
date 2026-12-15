import { site } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 text-center text-sm text-white/50">
      © {new Date().getFullYear()} {site.fullName} · Built with React and Tailwind CSS
    </footer>
  )
}
