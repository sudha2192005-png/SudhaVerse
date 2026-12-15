// ALL editable content lives here. Items marked PLACEHOLDER need your real details.
const env = import.meta.env

export const site = {
  name: 'SudhaVerse',
  fullName: 'Sudha C.',
  roles: ['Frontend Developer', 'React Developer', 'Software Developer'],
  intro:
    'Final-year Computer Science Engineering student who builds clear, responsive web interfaces with React and Tailwind CSS. Looking for a Frontend or Software Developer role where I can ship useful products and keep learning.',
  email: env.VITE_CONTACT_EMAIL || 'sudha2192005@gmail.com', // PLACEHOLDER
  github: env.VITE_GITHUB_URL || 'https://github.com/', // PLACEHOLDER: your profile URL
  linkedin: env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/', // PLACEHOLDER: your profile URL
  location: 'Tenkasi, Tamil Nadu, India',
  resume: '/Sudha_Resume.pdf', // replace public/resume.pdf
  profileImage: '/profile.jpeg', // e.g. '/profile.jpg' (put the file in /public). Empty shows initials.
}

export const about = {
  summary:
    'I am a Computer Science Engineering student who enjoys turning ideas into working interfaces. I focus on clean component structure, accessible markup, and layouts that work on every screen size.',
  objective:
    'To start my career as a Frontend or Software Developer, contribute to real products, and grow into a well-rounded full-stack engineer.',
  education: {
    degree: 'B.E. Computer Science and Engineering',
    school: 'J.P. College of Engineering, Tenkasi',
    cgpa: '8.7',
  },
  internships: [
    { company: 'Zoho Corporation', place: 'Tenkasi', details: '' }, // add role, dates, work done
    { company: 'Media Wave Technologies', place: 'Trichy', details: '' },
  ],
  certifications: [
    { title: 'NPTEL: Programming in Java', note: '94%, Gold + Elite' },
    { title: 'Infosys Springboard certifications', note: '' }, // add certificate names
  ],
}

// level: 0-100 shows a progress bar. Leave null to show the skill without a bar.
export const skills = [
  { category: 'Frontend', items: [
    { name: 'HTML', level: null }, { name: 'CSS', level: null }, { name: 'JavaScript', level: null },
    { name: 'React.js', level: null }, { name: 'Tailwind CSS', level: null } ] },
  { category: 'Backend', items: [{ name: 'Node.js', level: null }, { name: 'Express.js', level: null }] },
  { category: 'Database', items: [{ name: 'SQL', level: null }, { name: 'MySQL', level: null }] },
  { category: 'Tools', items: [{ name: 'Git', level: null }, { name: 'GitHub', level: null }, { name: 'VS Code', level: null }] },
]

const TBD = 'PLACEHOLDER: add a short description.'
export const projects = [
  { name: 'Elderly Monitoring System', description: TBD, tech: [], features: [], github: '', demo: '', image: '' },
  { name: 'Travel Expense Tracker', description: TBD, tech: [], features: [], github: '', demo: '', image: '' },
]

export const navLinks = [
  { id: 'home', label: 'Home' }, { id: 'about', label: 'About' }, { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' }, { id: 'contact', label: 'Contact' },
]
