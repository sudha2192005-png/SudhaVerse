# SudhaVerse

React + Vite + Tailwind CSS + Framer Motion portfolio.

    npm install
    npm run dev        # local
    npm run build      # production build

## What you still need to configure
1. **Content**: edit `src/data/content.js` (email, social links, internship details, certificates, project descriptions/tech/features/GitHub/demo URLs, skill levels). Anything marked PLACEHOLDER is not real data.
2. **Resume**: replace `public/resume.pdf` (currently a placeholder page).
3. **Profile photo**: add `public/profile.jpg` and set `profileImage: '/profile.jpg'`. Project screenshots work the same way via `image`.
4. **EmailJS** (contact form): create a free account at emailjs.com, add an email service and a template using the variables `from_name`, `reply_to`, `subject`, `message`. Copy `.env.example` to `.env` and fill `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`. Restart the dev server. Without these, the form validates and then offers a mailto fallback.
5. Social/email can also be set via `VITE_CONTACT_EMAIL`, `VITE_GITHUB_URL`, `VITE_LINKEDIN_URL` in `.env`.
