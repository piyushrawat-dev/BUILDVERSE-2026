<div align="center">

<img src="public/buildverse/build-verse-logo.png" alt="BUILD-VERSE 2026" width="460" />

### Learn. Innovate. Pitch.

The official microsite for **BUILD-VERSE 2026**, a two-day hands-on innovation event
organised by the **AWS Student Builders Group, Tulas University** as part of Utkrisht 2026.
The event has concluded, and the site now celebrates the winning teams.

![Status](https://img.shields.io/badge/event-concluded_successfully-16A34A)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?logo=greensock&logoColor=black)
![Rendering](https://img.shields.io/badge/home_page-static-7C3AED)

</div>

---

## Table of contents

- [Event at a glance](#event-at-a-glance)
- [What is on the site](#what-is-on-the-site)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Credits](#credits)

---

## Event at a glance

| | |
| --- | --- |
| **Status** | Concluded successfully. The site shows the winning teams |
| **Organiser** | AWS Student Builders Group, Tulas University |
| **Dates** | Day 1 on 29 October 2026, Day 2 on 30 October 2026, results on 31 October 2026 |
| **Format** | Learn at college, Build at home, Pitch at college |
| **Venue** | New Seminar Hall, Tulas University (Phase 1 and Phase 3) |
| **Who could join** | Students of Tulas University |
| **Team size** | 1 to 4 members (solo was allowed) |
| **Fee** | ₹100 per team |
| **Registration** | Google Form. It closed on 28 October 2026, 11:59 PM IST |

> These values mirror `config/buildverse.ts`, the single source of truth for all event content. If the two disagree, the config file is right.

### The three phases

| Phase | Where | When | What happened |
| --- | --- | --- | --- |
| **1. Learn** | At college | 29 Oct, 11:30 AM to 9:00 PM | Three expert sessions: one in person at the New Seminar Hall, two online in the evening |
| **2. Innovate** | At home | 29 Oct evening to 30 Oct | Teams submitted their idea (Form 1 at 6:00 PM), built overnight, and filed a progress report (Form 2 at midnight) |
| **3. Pitch** | At college | 30 Oct, 2:00 PM to 5:30 PM | Final demos and pitches to the judges at the New Seminar Hall |

---

## What is on the site

| Section | What it does |
| --- | --- |
| **Hero** | Title and tagline. Before the event it showed a registration countdown. In the concluded state it shows "Event concluded successfully" and a "See the winners" button |
| **Winners** | Appears only after the event: a thank-you panel and one card per winning team, with place, team lead and members (name, course and year only) |
| **About** | What BUILD-VERSE is, with the mascot artwork and three highlights |
| **Event Flow** | The three phases (Learn, Innovate, Pitch), each tagged **At college** or **At home** |
| **Timeline** | Day 1, Day 2 and results day as a "mission route": a three-phase strip, workshop sessions and the two forms. Before the event it shows live **Up next / Live now / Done** status and time-activated form buttons. After the event it is a plain recap |
| **Tracks** | 5 themes covering 17 innovation tracks. Each theme opens in an accessible modal |
| **Speakers** | Guest speakers and mentors with their session titles, topics and LinkedIn links |
| **Rules** | Eligibility, team size, fee, originality and tooling rules |
| **Prizes & Rewards** | The prize pool |
| **FAQs** | Collapsible answers, including how the hybrid format works |
| **Contact** | Organiser phone numbers and the WhatsApp community link |
| **Closing CTA** | A final thank-you banner over the campus scene, with Utkrisht branding |

---

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) |
| UI | React 19, TypeScript 5.7 |
| Styling | Tailwind CSS 3.4 |
| Animation | GSAP + `@gsap/react`, [Lenis](https://lenis.darkroom.engineering/) smooth scroll |
| Icons | `lucide-react` |
| Fonts | Poppins (body), JetBrains Mono (technical labels), Instrument Serif Italic (headings, bundled locally) |
| Images | `next/image` with WebP assets |
| Tests | Node's built-in test runner |

The site has no backend, database or environment variables. Registration and the two submission rounds used Google Forms. The home page is static, and anything that depends on the visitor's clock runs in the browser.

---

## Project structure

```
buildverse/
├── app/
│   ├── layout.tsx                # Root layout, fonts, metadata
│   ├── page.tsx                  # Landing page (/) that composes all sections
│   ├── globals.css               # Tailwind layers, dialog and bottom-sheet styles
│   └── favicon.ico
├── components/
│   ├── Header.tsx                # Sticky nav, mobile scrolling tab strip, top-right button
│   ├── Sections.tsx              # Hero, About, Flow, Rules, Prizes, FAQs, Contact, closing CTA
│   ├── Winners.tsx               # Concluded panel and winning team cards
│   ├── Schedule.tsx              # Timeline (exported as Timeline): live status or recap
│   ├── Speakers.tsx              # Guest speakers and their session details
│   ├── Tracks.tsx                # 5 theme cards and the track modal
│   ├── Countdown.tsx             # Registration countdown (before the event)
│   ├── RegisterButton.tsx        # Register call-to-action that follows the open or closed state
│   ├── SubmissionFormButton.tsx  # Form 1 and Form 2 button that unlocks at its opening time
│   ├── SubmissionFormsBanner.tsx # Not currently used on the page
│   ├── useRegistrationOpen.ts    # Browser-side registration open or closed state
│   ├── useCurrentTime.ts         # Shared browser clock for time-based UI
│   ├── GsapMotion.tsx            # Scroll animations
│   ├── SmoothScroll.tsx          # Lenis setup
│   ├── Decor.tsx                 # Sparkles and art dividers
│   ├── Mascot.tsx                # AWS mascot illustrations
│   └── Logos.tsx                 # SBG, BUILD-VERSE and Utkrisht logos
├── config/
│   └── buildverse.ts             # Single source of truth for event content
├── lib/
│   └── state.ts                  # Pure registration, countdown and form-state logic
├── public/buildverse/            # Logos, mascots, speaker posters, trophy art, campus scene, local font
├── tests/
│   └── state.test.ts             # Unit tests for lib/state.ts and config sanity
├── next.config.ts                # Image qualities and the /register redirect
├── tailwind.config.ts
└── package.json
```

---

## Credits

- **Organised by** the AWS Student Builders Group, Tulas University
- **Part of** Utkrisht 2026
- **Guest speakers** Mohit Raj (AWS), Sudha Subramaniam (IBM) and the HackOn with Amazon 6.0 winners from NIT Jamshedpur
- **Built by** Piyush Rawat, Tech Lead, AWS Student Builders Group ❤

For questions about the event, use the contact details and WhatsApp community link on the live site.
