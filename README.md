# ItWebDream

**A full-stack software studio — web, mobile, and backend products, shipped.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.2-blue)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-blue)](https://www.typescriptlang.org/)

This repository is the source for [itwebdream.com](https://itwebdream.com), ItWebDream's marketing and lead-generation website. It's built on the open-source [Launch UI](https://launchuicomponents.com) component template, customized and rebranded for ItWebDream.

---

## Company Profile

ItWebDream is a custom software development company delivering exceptional IT solutions tailored to the unique needs of businesses around the world. With a clear focus on innovation, quality, and customer satisfaction, we help organizations navigate digital transformation with confidence — partnering with clients at every stage, from early-stage startups to enterprises.

We bring together industry best practices, deep technical expertise, and a broad understanding of business domains to build scalable, secure, performance-driven software that drives real value for our clients.

### By the numbers

| Metric | Description |
| --- | --- |
| **120+** | projects shipped across web, mobile and backend |
| **60+** | clients, from early-stage startups to enterprises |
| **8+ yrs** | combined experience shipping production software |
| **15+** | languages and frameworks across the full stack |

### What we do

- **Web Development** — fast, accessible web apps and marketing sites built with React, Next.js and modern tooling
- **Mobile Apps** — native-feeling iOS and Android apps built with Flutter and React Native
- **Backend & APIs** — reliable services and APIs built with Node.js, Express, Django and Python
- **Cloud & DevOps** — CI/CD, containers and cloud infrastructure that scales with you
- **UI/UX Design** — interfaces that look great and convert, from wireframe to pixel
- **Custom Software** — bespoke internal tools and platforms tailored to your workflow
- **E-commerce Solutions** — storefronts, checkouts and integrations that drive revenue
- **Educational Platforms** — feature-rich LMS with virtual classrooms, assessments and course management
- **Enterprise Solutions** — scalable ERP, CRM and workflow automation systems
- **Maintenance & Support** — ongoing monitoring, updates and support after launch

### Contact

- **Email:** [itwebdream@gmail.com](mailto:itwebdream@gmail.com)
- **Phone:** +91 8707579029
- **Address:** Lucknow, Sahara Road, Jankipuram, 226021, Uttar Pradesh, India
- **Web:** [itwebdream.com](https://itwebdream.com)

---

## Project

### Quick Start

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure environment variables (contact form email delivery, via [Resend](https://resend.com)):

   ```bash
   # .env.local
   RESEND_API_KEY=your_resend_api_key
   RESEND_FROM_EMAIL=noreply@itwebdream.com
   RESEND_TO_EMAIL=itwebdream@gmail.com
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view the site.

### Project Structure

```text
app/                    Next.js App Router pages (home, about, services, technologies, contact, /api/contact)
components/sections/    Page sections (hero, services, technologies, testimonials, stats, faq, cta, about, contact)
components/ui/          Shared UI primitives (buttons, cards, accordion, spotlight/border-beam/reveal animation primitives, ...)
components/logos/       Tech stack logo icons
config/site.ts          Site-wide config: company info, links, stats
lib/                    Shared utilities
styles/                 Global CSS utilities (glass effects, fades, line separators)
```

### Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **UI:** [React 19](https://react.dev/), [shadcn/ui](https://ui.shadcn.com/), [Radix UI](https://www.radix-ui.com/) primitives
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animation:** [Motion](https://motion.dev/) (scroll-triggered reveals, border beams, count-up stats)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Email:** [Resend](https://resend.com) for the contact form
- **Icons:** [Lucide](https://lucide.dev/)

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## License

The underlying [Launch UI](https://launchuicomponents.com) component template is licensed under the [MIT License](LICENSE.md). ItWebDream's branding, copy and company content are © ItWebDream — all rights reserved.
