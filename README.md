# Nikil V — Portfolio

React 18 + Vite + Tailwind CSS + Framer Motion. Single page, no router needed.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build locally
```

## Before you deploy (5 things)

| What | Where | How |
|---|---|---|
| **Contact form** | `.env` | Get a free access key at https://web3forms.com (it is emailed to nikilvijay2605@gmail.com). Copy `.env.example` → `.env` and set `VITE_WEB3FORMS_ACCESS_KEY`. On Vercel/Netlify add the same variable in the dashboard. Until then the form shows a notice and never claims a message was sent. |
| **Profile photo** | `public/images/` + `src/data/profile.js` | Add e.g. `nikil.jpg` (portrait, ~600×720), set `profileImage: 'images/nikil.jpg'` and `profileImageIsPlaceholder: false`. |
| **Certificate photo** | `public/images/` + `src/data/profile.js` | Add e.g. `mern-certificate.jpg` and set `certifications[0].image`. The preview and click-to-enlarge viewer turn on automatically. |
| **Project details** | `src/data/profile.js` → `projects` | Fill `technologies` (array), `github`, `live`, `screenshot`. Anything left `null`/`[]` shows as "Coming soon / To be updated". |
| **Domain SEO** | `index.html` | After deploying, add `<link rel="canonical">`, `og:url` and `og:image`. |

## Resume

`public/resume/Nikil-V-Resume.pdf` is generated from `scripts/generate_resume.py`.
Edit the `RESUME` dict at the top, then run `npm run resume` (needs Python 3 + `pip install reportlab`).
Or simply replace the PDF with your own file of the same name.

## Structure

```
src/
  data/profile.js      ← all content (edit this)
  sections/            ← Hero, About, Skills, Projects, Experience, Education, Training, Certifications, Contact
  components/          ← Navbar, Footer, Section, Reveal, Icon, Background, WhatsAppButton
  hooks/               ← useTheme (saved in localStorage), useActiveSection, useDialog (focus trap/Esc)
  lib/utils.js         ← asset paths, WhatsApp link
```

## Notes

- Theme: follows the system on first visit; the toggle saves the choice.
- Accessibility: skip link, semantic landmarks, one `h1`, labelled controls, focus-visible rings, keyboard-operable modals (Esc + focus trap), `prefers-reduced-motion` respected (CSS + Framer `MotionConfig`).
- `base: './'` in `vite.config.js` means the build works on any host or sub-path (GitHub Pages included).
- Deploy: Vercel / Netlify — build command `npm run build`, output `dist`.
