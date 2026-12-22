# Sarthak Shaw — Obsidian Portfolio (`sarthakshaw.in`)

Personal developer portfolio for **Sarthak Shaw** (B.Tech Computer Science and Business Systems student at Academy of Technology, MAKAUT).

## Routes
- `/` — Home (Asymmetric hero, selected projects preview, technical interests, education preview)
- `/about` — Personal profile, CSBS journey, AI & IoT focus
- `/skills` — Scroll-reactive infinite technology marquee & categorized verified stack
- `/projects` — Project directory (`IN DEVELOPMENT` builds)
- `/projects/nexa` — NEXA — Personal AI Assistant architecture & status
- `/projects/whatsapp-automation` — WhatsApp AI Automation — Salon overview & status
- `/experience` — Independent builds, academic practicals, and technical exploration
- `/education` — Academy of Technology (MAKAUT), Class 12 (CBSE), coursework & timeline
- `/achievements` — Shotokan Karate — Black Belt
- `/resume` — One-page ATS browser preview & PDF download integration
- `/contact` — Direct contact channels & validated `/api/contact` form

## Local Development

```bash
npm install
cp .env.example .env.local
# Add your RESEND_API_KEY in .env.local
npm run dev
```

## Adding Verified Resume PDF
Place the finalized PDF at:
`public/resume/Sarthak_Shaw_Resume.pdf`

Once present, the `/resume` page automatically activates the direct `Download Verified PDF` button.

## Production Deployment (Vercel — `https://sarthakshaw.in`)
1. Push repository to GitHub and import into Vercel.
2. Configure Environment Variables in **Project Settings → Environment Variables**:
   - `RESEND_API_KEY`
   - `CONTACT_FROM_EMAIL` (must use a verified domain sender in Resend, e.g. `contact@sarthakshaw.in`)
   - `CONTACT_TO_EMAIL` (`sarthakshaw000@gmail.com`)
3. Add `sarthakshaw.in` and `www.sarthakshaw.in` under **Project Settings → Domains**.
   - Point DNS (`A` record `@ -> 76.76.21.21` and `CNAME www -> cname.vercel-dns.com`, or Vercel Nameservers).
   - Vercel provisions TLS/SSL automatically and redirects HTTP → HTTPS; `next.config.ts` permanently redirects `www.sarthakshaw.in` → `https://sarthakshaw.in`.
