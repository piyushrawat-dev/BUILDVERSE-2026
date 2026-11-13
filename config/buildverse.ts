// ============================================================
// BUILD-VERSE 2026 — the ONE file to edit for event content
// ============================================================
// Everything the page and the registration API show or enforce lives here.
// Change a value, redeploy, done. Nothing else needs touching.
// Dates are written with the +05:30 (IST) offset on purpose.
// ============================================================

export interface BuildVerseConfig {
  name: string;
  tagline: string;
  organiser: string;
  /** Registration closes at this moment (server enforces it, not just the page). */
  registrationDeadline: string;
  teamSize: { min: number; max: number };
  feeInr: number;
  /** Who may register. Shown on the page and in the FAQ. */
  eligibility: string;
  /** `art: true` shows the supplied ₹1,50,000+ artwork. Set it to false if you change the amount. */
  prize: { headline: string; totalInr: number | null; art: boolean; details: string; items: string[] };
  /** Empty array => "To be revealed soon" is shown instead. */
  judges: { name: string; title: string }[];
  /** What each finishing position receives (from the organisers' rewards sheet). `kiroCredits` is per team member. */
  rewards: { position: string; cashInr?: number; vouchers?: boolean; items: string[]; kiroCredits: boolean }[];
  /**
   * The AWS exam vouchers given to positions with `vouchers: true`. `badge` is an optional image path under /public
   * (for example "/buildverse/badges/cloud-practitioner.png"). The chip shows without a badge until you add the file.
   */
  voucherInfo: { summary: string; exams: { name: string; badge?: string }[] };
  /** Line shown for every participant. */
  participantReward: string;
  /** Value of the 1,000 KIRO credits each team member of a ranked team receives. */
  kiroCreditValueInr: number;
  /** The three phases. The main idea of the event: Learn at college, Build at home, Pitch at college. */
  phases: {
    n: 1 | 2 | 3;
    name: string;
    place: "college" | "home";
    placeLabel: string; // "At college" / "At home"
    when: string;
    summary: string;
  }[];
  /** One line shown under the flow and after the event ends. */
  resultsLine: string;
  /**
   * Set to true once the event is over. The site switches to its "concluded" state: registration and form
   * buttons disappear, the timeline becomes a recap and a Winners section appears after the hero.
   */
  eventConcluded: boolean;
  /** Shown in the hero, the timeline and the closing banner when `eventConcluded` is true. */
  concludedLine: string;
  /**
   * Winning teams, shown in this order. Leave empty until they are announced.
   * `place` is optional ("Winning Team" is shown without it); `medal` adds a gold / silver / bronze card style
   * (use it for the top three). Members show name, course and year only.
   */
  winners: {
    place?: string;
    medal?: "gold" | "silver" | "bronze";
    team: string;
    members: { name: string; course: string; year: string; lead?: boolean }[];
    project?: string;
    track?: string;
  }[];
  /** Day-by-day schedule. Times are shown as written; `start`/`end` (ISO, IST) only drive the "Live now / Next up" badges. */
  days: {
    date: string; // ISO date, IST
    day: string; // "29"
    month: string; // "OCT"
    label: string; // "Day 01"
    title: string;
    subtitle: string;
    mascot?: "pitch" | "trophy";
    steps: {
      icon: "learn" | "idea" | "build" | "progress" | "pitch" | "result";
      phase?: 1 | 2 | 3; // links the step to the phase strip
      place?: { kind: "college" | "home"; label: string };
      time?: string; // as displayed, e.g. "2:00 PM – 5:30 PM"; leave out until announced
      timeNote?: string;
      title: string;
      description: string;
      badge: { text: string; tone: "neutral" | "info" | "warn" };
      start?: string;
      end?: string;
      form?: {
        name: string;
        url: string;
        opensAt: string;
        timeLabel: string;
        buttonLabel: string;
        closesAt?: string;
      };
      /** Workshop sessions (used by the "Learn: Expert Workshops" step). */
      sessions?: {
        time: string;
        mode: "physical" | "online";
        venue?: string;
        speakers: {
          name: string;
          role: string;
          org: string;
          linkedIn?: string;
          highlights?: string[];
        }[];
        title: string;
        topics?: string[];
      }[];
    }[];
  }[];
  utkrisht: { show: boolean; text: string };
  /** Overarching theme shown above the innovation tracks. */
  trackTheme: { title: string; statement: string };
  /** 5 categories, 18 tracks. `icon` is a key into the icon map in components/Tracks.tsx. */
  trackCategories: { id: string; icon: string; name: string; hint: string; tracks: { title: string; description: string; icon: string }[] }[];
  rules: string[];
  faqs: { q: string; a: string }[];
  /** Leave phone/whatsapp empty to hide them. */
  contacts: { name: string; phone: string }[];
  whatsappUrl: string;
  siteUrl: string;
  registrationFormUrl: string;
  forms: {
    ideaSubmission: {
      name: string;
      shortName: string;
      url: string;
      opensAt: string; // ISO IST
      timeLabel: string;
      closesAt?: string;
    };
    progressReport: {
      name: string;
      shortName: string;
      url: string;
      opensAt: string; // ISO IST
      timeLabel: string;
      closesAt?: string;
    };
  };
}

export const BUILDVERSE: BuildVerseConfig = {
  name: "BUILD-VERSE 2026",
  tagline: "Learn. Innovate. Pitch.",
  organiser: "AWS Student Builders Group, Tulas University",
  registrationFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfvXQBNtTPuO_nf2rJ2lQ3YXtIHAKX1KfoFGr9vQtW7z5-KXQ/viewform",
  // 28 Oct 2026, 11:59 PM IST. Must be BEFORE the Day 1 workshop starts.
  registrationDeadline: "2026-10-28T23:59:00+05:30",
  teamSize: { min: 1, max: 4 },
  feeInr: 100,
  eligibility: "Open to all students of Tulas University.",
  prize: {
    headline: "₹1,50,000+",
    totalInr: 150000,
    art: true,
    details: "Cash prizes, AWS Certification vouchers, AWS credits and KIRO credits for the top five teams, plus KIRO credits and AWS goodies for every participant.",
    items: [],
  },
  judges: [],
  rewards: [
    { position: "1st Position", cashInr: 5000, vouchers: true, items: [], kiroCredits: true },
    { position: "2nd Position", cashInr: 3000, vouchers: true, items: [], kiroCredits: true },
    { position: "3rd Position", cashInr: 2000, vouchers: true, items: [], kiroCredits: true },
    { position: "4th Position", items: ["AWS Credits worth ₹2,500"], kiroCredits: true },
    { position: "5th Position", items: ["AWS Credits worth ₹2,500"], kiroCredits: true },
  ],
  voucherInfo: {
    summary: "2 AWS Certification Vouchers worth ₹20,000 ($100 each)",
    exams: [
      { name: "AWS Certified Cloud Practitioner", badge: "/buildverse/badges/cloud-practitioner.webp" },
      { name: "AWS Certified AI Practitioner", badge: "/buildverse/badges/ai-practitioner.webp" },
    ],
  },
  kiroCreditValueInr: 2000,
  participantReward: "KIRO Credits and AWS goodies worth ₹50,000+ for all participants",
  phases: [
    {
      n: 1, name: "Learn", place: "college", placeLabel: "At college", when: "29 Oct · 11:30 AM – 9:00 PM",
      summary: "Attend expert sessions at the New Seminar Hall and online in the evening with industry leaders.",
    },
    {
      n: 2, name: "Innovate", place: "home", placeLabel: "At home", when: "29 Oct evening to 30 Oct",
      summary: "Submit your idea, then develop your solution and build your prototype or working product from home.",
    },
    {
      n: 3, name: "Pitch", place: "college", placeLabel: "At college", when: "30 Oct · 2:00 – 5:30 PM",
      summary: "Come back to the New Seminar Hall, demonstrate your original working product and pitch it to the judges.",
    },
  ],
  resultsLine: "Results will be announced on 31 October.",
  eventConcluded: true,
  concludedLine: "BUILD-VERSE 2026 concluded successfully. Results were announced on 31 October.",
  winners: [
    {
      place: "Winner",
      medal: "gold",
      team: "NEXORA UNITED",
      members: [
        { name: "Harsh Shrivastava", course: "B.Tech CSE", year: "2nd Year", lead: true },
        { name: "Amandeep Singh", course: "B.Tech CSE", year: "2nd Year" },
        { name: "Bishu Kumar", course: "B.Tech CSE", year: "2nd Year" },
        { name: "Khurshid Alam", course: "B.Tech CSE", year: "2nd Year" },
      ],
    },
    {
      place: "1st Runner-up",
      medal: "silver",
      team: "CodeScythe",
      members: [
        { name: "Prashant Krishan Bharti", course: "B.Tech CSE", year: "3rd Year", lead: true },
        { name: "Ritish Dhar", course: "B.Tech CSE", year: "3rd Year" },
        { name: "Aditya Rawat", course: "B.Tech Data Science", year: "3rd Year" },
      ],
    },
    {
      place: "2nd Runner-up",
      medal: "bronze",
      team: "MIND MENDERS",
      members: [
        { name: "Maahi Mittal", course: "B.Tech CSE", year: "3rd Year", lead: true },
        { name: "Manasvi Mishra", course: "B.Tech CSE", year: "3rd Year" },
        { name: "Avantika Chauhan", course: "B.Tech CSE", year: "3rd Year" },
        { name: "Ishika Choudhary", course: "B.Tech CSE", year: "3rd Year" },
      ],
    },
    {
      place: "3rd Runner-up",
      team: "HAWK",
      members: [
        { name: "Abhay Rawat", course: "B.Tech CSE", year: "2nd Year", lead: true },
        { name: "Alok Kumar", course: "B.Tech CSE", year: "2nd Year" },
        { name: "Aditya Anand", course: "B.Tech CSE", year: "2nd Year" },
        { name: "Aditya Raj", course: "B.Tech CSE", year: "2nd Year" },
      ],
    },
    {
      place: "4th Runner-up",
      team: "ORDINEX",
      members: [
        { name: "Pankaj Kumar Yadav", course: "B.Tech CSE", year: "2nd Year", lead: true },
        { name: "Niraj Chaudhary", course: "B.Tech CSE", year: "2nd Year" },
        { name: "Parth Kashyap", course: "B.Tech CSE", year: "2nd Year" },
        { name: "Nandani Chaudhary", course: "B.Tech CSE", year: "2nd Year" },
      ],
    },
  ],
  days: [
    {
      date: "2026-10-29",
      day: "29",
      month: "OCT",
      label: "Day 01",
      title: "Learn at college, then build at home",
      subtitle: "Hybrid workshops · Idea submission · Prototype building · Progress report",
      steps: [
        {
          icon: "learn",
          phase: 1,
          place: { kind: "college", label: "New Seminar Hall" },
          time: "11:30 AM – 9:00 PM",
          title: "Learn: Expert Workshops",
          description: "Three expert sessions across the day — one hybrid and two online. Students must be present at the New Seminar Hall for the first session.",
          badge: { text: "Hybrid · be present for Session 1", tone: "neutral" },
          start: "2026-10-29T11:30:00+05:30",
          end: "2026-10-29T21:00:00+05:30",
          sessions: [
            {
              time: "11:30 AM – 12:30 PM",
              mode: "physical",
              venue: "New Seminar Hall, Tulas University",
              speakers: [
                {
                  name: "Mohit Raj",
                  role: "Software Development Engineer",
                  org: "Amazon Web Services (AWS)",
                  linkedIn: "https://www.linkedin.com/in/mohit-raj-570a6a1b2/",
                  highlights: ["SDE at Amazon Web Services (AWS)"],
                },
              ],
              title: "Building with AI: From Idea to Product",
              topics: [
                "How to use AI and AI tools effectively",
                "Accelerate development and build smarter",
                "Turn ideas into functional products within a limited timeframe",
                "Making the most of AI-powered workflows",
              ],
            },
            {
              time: "7:00 PM – 8:00 PM",
              mode: "online",
              speakers: [
                {
                  name: "Sudha Subramaniam",
                  role: "AWS Community Builder in AI Engineering · Application & Migration Architect",
                  org: "IBM",
                  linkedIn: "https://www.linkedin.com/in/sudhast/",
                  highlights: [
                    "AWS re:Invent All Builders Welcome Grant Recipient",
                    "Mentor & Judge at Hacktoberfest Hack Day Bengaluru 2026",
                    "AWS Professional & AI Certified · Claude Certified Architect",
                  ],
                },
              ],
              title: "AI Engineering & Generative AI in Practice",
              topics: [
                "Insights into AI Engineering and Generative AI",
                "AI-powered development with Kiro IDE — idea to implementation",
                "Modern engineering approaches for impactful solutions",
                "Lessons from technical writing, mentoring, and community knowledge-sharing",
              ],
            },
            {
              time: "8:00 PM – 9:00 PM",
              mode: "online",
              speakers: [
                {
                  name: "Apoorva Jain",
                  role: "HackOn with Amazon 6.0 Winner",
                  org: "NIT Jamshedpur",
                  linkedIn: "https://www.linkedin.com/in/apoorva-jain-07a81128a/",
                },
                {
                  name: "Sweksha Misra",
                  role: "HackOn with Amazon 6.0 Winner",
                  org: "NIT Jamshedpur",
                  linkedIn: "https://www.linkedin.com/in/sweksha-misra-68a9121a7/",
                },
                {
                  name: "Shalini Singh",
                  role: "HackOn with Amazon 6.0 Winner",
                  org: "NIT Jamshedpur",
                  linkedIn: "https://www.linkedin.com/in/shalini-singh-6358a728a/",
                },
              ],
              title: "Think Like a Hackathon Winner",
              topics: [
                "How to think differently and identify problems worth solving",
                "Brainstorm, validate, and refine ideas into strong solutions",
                "Plan, divide tasks, and build effectively under time constraints",
                "Collaborate as a team and leverage everyone's strengths",
                "Pitch your solution, stand out, and compete to win",
              ],
            },
          ],
        },
        {
          icon: "idea",
          time: "6:00 PM",
          title: "Round 1: Idea Submission",
          description: "The first form is shared with participants. Submit your project idea, the problem you are solving and your proposed solution. Then start building.",
          badge: { text: "Form 01 opens", tone: "info" },
          start: "2026-10-29T18:00:00+05:30",
          form: {
            name: "Form 1: Idea Submission",
            url: "https://forms.gle/UqiiMdr3BeDUVdkG6",
            opensAt: "2026-10-29T18:00:00+05:30",
            timeLabel: "6:00 PM",
            buttonLabel: "Submit Idea (Form 1)",
          },
        },
        {
          icon: "build",
          phase: 2,
          place: { kind: "home", label: "Build from Home" },
          time: "6:00 PM – Next Day",
          title: "Innovate: Build at Home",
          description: "Develop your solution and build your prototype or product from home. Collaborate with your team, implement core features, and build through the night leading up to the final pitch.",
          badge: { text: "Overnight prototype build", tone: "neutral" },
          start: "2026-10-29T18:00:00+05:30",
          end: "2026-10-30T14:00:00+05:30",
        },
        {
          icon: "progress",
          time: "12:00 AM",
          timeNote: "Midnight, night of 29–30 Oct",
          title: "Round 2: Progress Report",
          description: "At midnight, fill the progress form. Report your progress, explain your prototype and document the work completed so far.",
          badge: { text: "Form 02 opens", tone: "info" },
          start: "2026-10-30T00:00:00+05:30",
          form: {
            name: "Form 2: Project Progress Report",
            url: "https://forms.gle/186ogkj7tcjq6kKQ6",
            opensAt: "2026-10-30T00:00:00+05:30",
            timeLabel: "12:00 AM Midnight",
            buttonLabel: "Submit Progress Report (Form 2)",
          },
        },
      ],
    },
    {
      date: "2026-10-30",
      day: "30",
      month: "OCT",
      label: "Day 02",
      title: "Pitch at college",
      subtitle: "Final presentation · Project evaluation",
      mascot: "pitch",
      steps: [
        {
          icon: "pitch",
          phase: 3,
          place: { kind: "college", label: "New Seminar Hall" },
          time: "2:00 PM – 5:30 PM",
          title: "Round 3: Final Presentation & Pitch",
          description: "Present at the same venue, the New Seminar Hall. Demonstrate your original, properly built product and pitch your idea to the evaluation panel.",
          badge: { text: "Be present at the venue", tone: "neutral" },
          start: "2026-10-30T14:00:00+05:30",
          end: "2026-10-30T17:30:00+05:30",
        },
      ],
    },
    {
      date: "2026-10-31",
      day: "31",
      month: "OCT",
      label: "Results",
      title: "Results announced",
      subtitle: "The organising team announces the results of BUILD-VERSE 2026",
      mascot: "trophy",
      steps: [
        {
          icon: "result",
          title: "Results announcement",
          description: "Results will be announced on 31 October.",
          badge: { text: "At college · Auditorium", tone: "info" },
        },
      ],
    },
  ],
  forms: {
    ideaSubmission: {
      name: "Form 1: Idea Submission",
      shortName: "Form 1 (Idea Submission)",
      url: "https://forms.gle/UqiiMdr3BeDUVdkG6",
      opensAt: "2026-10-29T18:00:00+05:30",
      timeLabel: "6:00 PM, 29 Oct",
    },
    progressReport: {
      name: "Form 2: Project Progress Report",
      shortName: "Form 2 (Progress Report)",
      url: "https://forms.gle/186ogkj7tcjq6kKQ6",
      opensAt: "2026-10-30T00:00:00+05:30",
      timeLabel: "12:00 AM Midnight, night of 29–30 Oct",
    },
  },
  utkrisht: { show: true, text: "Part of Utkrisht 2026." },
  trackTheme: { title: "BUILD THE FUTURE", statement: "From Intelligent Systems to Quantum Possibilities." },
  trackCategories: [
    {
      id: "ai", icon: "brain", name: "AI & Intelligent Systems", hint: "Your idea learns, predicts, sees or acts on its own.",
      tracks: [
        { icon: "bot", title: "Agentic AI & Autonomous Systems", description: "AI agents, multi-agent collaboration, autonomous workflows, and intelligent task automation." },
        { icon: "sparkles", title: "Generative AI & Foundation Models", description: "AI-powered content generation, RAG applications, document intelligence, and domain-specific AI tools." },
        { icon: "eye", title: "Computer Vision & Spatial Computing", description: "Image recognition, video analysis, visual accessibility, augmented reality, and interactive 3D experiences." },
        { icon: "chart", title: "Data Intelligence & Predictive Analytics", description: "Forecasting, recommendation systems, decision-support tools, and data-driven applications." },
      ],
    },
    {
      id: "hardware", icon: "cpu", name: "Hardware, IoT & Cyber-Physical Systems", hint: "Your idea talks to the physical world through sensors, devices or signals.",
      tracks: [
        { icon: "wifi", title: "Smart Connected Devices & IoT Systems", description: "Sensor networks, home automation, smart campus solutions, and connected hardware devices." },
        { icon: "factory", title: "Industrial IoT & Automation", description: "Predictive maintenance, asset tracking, telemetry, and automated industrial workflows." },
        { icon: "radio", title: "Robotics & Autonomous Hardware", description: "Drones, robotic arms, obstacle-avoidance vehicles, and embedded sensor integration." },
        { icon: "shield", title: "Cyber-Physical Security & Device Intelligence", description: "Hardware-level security, anomaly detection, edge authentication, and secure firmware design." },
      ],
    },
    {
      id: "software", icon: "layers", name: "Software Engineering & Infrastructure", hint: "Your idea is a platform, a tool, a pipeline or a product for businesses.",
      tracks: [
        { icon: "cloud", title: "Cloud-Native & Distributed Applications", description: "Cloud-based platforms, serverless applications, distributed systems, APIs, and scalable digital services." },
        { icon: "code", title: "Developer Tools & Engineering Productivity", description: "CLI tools, testing automation, code analysis, CI/CD utilities, and workflow enhancements." },
        { icon: "database", title: "Data Engineering & Knowledge Systems", description: "Data pipelines, knowledge graphs, intelligent search, information retrieval, and data management systems." },
        { icon: "wallet", title: "FinTech & Digital Commerce", description: "Personal finance tools, digital payment applications, fraud prevention, business automation, and e-commerce platforms." },
      ],
    },
    {
      id: "applied", icon: "sparkles", name: "Applied Tech: Health, Education & Society", hint: "Your idea solves a problem in everyday life, health, learning or city living.",
      tracks: [
        { icon: "heart", title: "HealthTech & Assistive Technology", description: "Healthcare information tools, accessible applications, assistive interfaces, and digital wellbeing platforms." },
        { icon: "graduation", title: "EdTech & Future of Learning", description: "Adaptive learning platforms, educational simulations, skill assessment, and personalised learning applications." },
        { icon: "panels", title: "Future Interfaces & Digital Experiences", description: "Conversational interfaces, accessibility-first UX, immersive web experiences, and innovative software interactions." },
        { icon: "bus", title: "Smart Mobility & Urban Intelligence", description: "Route optimisation, transport planning, traffic analysis, logistics software, and urban service platforms." },
      ],
    },
    {
      id: "open", icon: "lightbulb", name: "Open Innovation", hint: "Your idea does not fit anywhere else. That is fine.",
      tracks: [
        { icon: "lightbulb", title: "Open Innovation", description: "An open category for any original software-based project that does not fit the other tracks. Examples include AgriTech, tourism, civic technology, productivity tools, social-impact applications, and other innovative digital solutions." },
      ],
    },
  ],
  rules: [
    "Eligibility: Open to all students of Tulas University.",
    "Team size: 1–4 participants per team. Solo participation is allowed.",
    "Registration fee: ₹100 per team.",
    "Event format: Learn at college, Build at home, Pitch at college. Phase 1 (29 Oct) and Phase 3 (30 Oct) take place at the New Seminar Hall, and participants must be present at the venue.",
    "Fill the idea submission form (Form 01) after the workshop and the progress form (Form 02) at midnight on 29–30 October.",
    "Build an original product or solution. Plagiarism is not allowed.",
    "You may use tools and technologies introduced in the workshop, including but not limited to AWS Kiro, Google Antigravity, Cursor and other relevant tools.",
    "Submit a working prototype and present it to the judging panel.",
    "Follow the event timeline, submission guidelines and judging criteria shared by the organising team.",
  ],
  faqs: [
    { q: "Who can participate?", a: "Any student of Tulas University. Register as a solo participant or a team of up to 4." },
    { q: "Is the event online or offline?", a: "Both. Phase 1 (Learn) has an hybrid session at college followed by evening online expert sessions. Phase 2 (Innovate) is building your prototype from home. Phase 3 (Pitch) is in-person at college. In short: Learn at college, Build at home, Pitch at college." },
    { q: "Do I have to be at college on 29 October?", a: "Yes. Students must be present at the New Seminar Hall for Session 1 (11:30 AM – 12:30 PM). The evening expert sessions (7:00 PM – 9:00 PM) take place online." },
    { q: "Where do we build our project?", a: "At home. After submitting your idea in Form 01 at 6:00 PM, you and your team work on your prototype and product from home throughout the night." },
    { q: "What are Form 01 and Form 02?", a: "Form 01 is the idea submission, shared around 6:00 PM on 29 October. Form 02 is the progress report, which opens at midnight on the night of 29–30 October. Both form links become clickable directly on this website as soon as their respective round starts." },
    { q: "When and where is the final pitch?", a: "On 30 October, from 2:00 PM to 5:30 PM, at the same venue: the New Seminar Hall. Present your idea and your properly, originally built product to the judges." },
    { q: "Are the tracks separate competitions?", a: "No. The tracks only help you choose a direction. All tracks follow the same competition rules and judging criteria." },
    { q: "What kind of projects can we build?", a: "Any original software project that fits one of the 18 innovation tracks. Open Innovation covers ideas that fit none of them. A working prototype is required for the pitch." },
    { q: "Which tools and technologies can we use?", a: "Anything introduced in the workshop, such as AWS Kiro, Google Antigravity and Cursor, plus other relevant tools. Your solution must be original." },
    { q: "Will accommodation be provided?", a: "No. The event is for Tulas University students." },
  ],
  // TODO(organisers): fill in the real numbers (kept empty so nothing wrong is shown).
  contacts: [
    { name: "Piyush Rawat", phone: "+91 9685221532" },
    { name: "Oskar Rana", phone: "+91 8630369690" },
  ],
  whatsappUrl: "https://chat.whatsapp.com/Dy6s9Lo9rFpLNbrMkgUgQ6",
  siteUrl: "/",
};
