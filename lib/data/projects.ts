import type { WebProject } from "@/lib/types";

/**
 * Websites built by GREAT VAL. URLs were supplied by the owner and
 * descriptions are based on what each live site actually shows.
 */
export const webProjects: WebProject[] = [
  {
    id: "prosper-shots",
    name: "Prosper Shots",
    category: "Photography & film studio",
    description:
      "Website for a photography, film, design, and creative training studio in Otuoke, Bayelsa.",
    url: "https://prosper-shots.vercel.app",
    highlights: [
      "Portfolio and quote requests",
      "Online booking",
      "Client gallery access",
      "Academy information",
    ],
  },
  {
    id: "model-x-africa",
    name: "Model X Africa",
    category: "Talent agency",
    description:
      "Website for a pan-African talent management agency, built around its roster and talent applications.",
    url: "https://www.modelxafrica.com",
    highlights: [
      "Talent roster",
      "Face of Bayelsa Universities competition",
      "Talent applications",
    ],
  },
  {
    id: "pulselog",
    name: "PulseLog",
    category: "Mobile app · Productivity",
    description:
      "A daily execution tracker for creators, builders and entrepreneurs: set goals, check in daily, and watch consistency compound.",
    url: "https://github.com/uemmanuel057-prog/greatval-site/releases/download/pulselog-v1.0.0-beta/application-6aeecf4d-4669-4d04-925f-26b9249f82c1.apk",
    highlights: ["React Native", "Expo", "Daily check-ins", "Weekly targets"],
    kind: "app",
    status: "in-progress",
    platformLabel: "Android · Beta 1.0.0",
    action: { label: "Test beta version", note: "Android only · 116 MB download" },
  },
  {
    id: "evad-stars-academy",
    name: "Evad Stars Academy",
    category: "School website",
    description:
      "Website for a school in Apo Wumba, Abuja covering Early Years, Primary and Secondary education, built as a multi-page static site.",
    highlights: ["About", "Academics", "Admissions", "School life", "Contact"],
    status: "in-progress",
    url: "https://evad-stars-academy.netlify.app/",
    platformLabel: "School website · In build",
    action: { label: "Visit site", note: "Work in progress" },
  },
  {
    id: "campus-life",
    name: "Campus Life",
    category: "Browser game · Simulation",
    description:
      "A 3D campus life simulation that runs in the browser, set at Federal University Otuoke and growing to more campuses, with its own multiplayer server.",
    highlights: ["Three.js", "Physics", "Multiplayer", "Installable on phones", "Multiple campuses"],
    status: "in-progress",
    platformLabel: "Browser game · Launch prep",
    action: { label: "", note: "Not live yet" },
  },
  {
    id: "cartel",
    name: "Cartel",
    category: "E-commerce platform",
    description:
      "A multi-tenant online shopping mall: vendors rent a space and get their own storefront, and shoppers browse every store in one place. A companion mobile app is in its early foundation.",
    highlights: ["Next.js", "Supabase", "Paystack", "Expo mobile app", "Working name"],
    status: "in-progress",
    platformLabel: "Platform · In development",
    action: { label: "", note: "Not live yet" },
  },
  {
    id: "fuo-halloween-gate-pass",
    name: "FUO Halloween Door Pass",
    category: "Event website · Door pass",
    description:
      "Mobile-first door pass for FUO Halloween Party 1.0 in Otuoke. Guests scan a QR code, follow the event's social accounts, enter their name and unlock a live approved-entry pass that ushers can check at a glance.",
    url: "https://halloweengatepass.netlify.app",
    highlights: ["HTML · CSS · JavaScript", "QR code entry", "Live pass with pass code", "Netlify"],
    platformLabel: "Event site · 21 Nov",
  },
  {
    id: "clip-it",
    name: "CLIP IT",
    category: "Desktop tool · AI video",
    description:
      "A local AI clipping studio that turns long YouTube videos, podcasts and stream recordings into 9:16 vertical shorts with word-by-word captions. It runs on a Windows laptop.",
    highlights: ["Python · FastAPI", "Local AI", "Word-by-word captions", "Live stream mode"],
    kind: "app",
    status: "in-progress",
    platformLabel: "Windows · Local app",
    action: { label: "", note: "Personal tool · Not public" },
  },
  {
    id: "ai-film-studio",
    name: "GREAT VAL AI Film Studio",
    category: "Desktop tool · Film production",
    description:
      "A local-first, AI-assisted film production studio for Windows 11, taking a project from idea and screenplay through storyboards and editing to a rendered export. AI providers are optional plug-ins.",
    highlights: ["Python backend", "Screenplay & storyboards", "Timeline editor", "Blender renders"],
    kind: "app",
    status: "in-progress",
    platformLabel: "Windows · Local app",
    action: { label: "", note: "Personal tool · Not public" },
  },
  {
    id: "jarvis",
    name: "GREAT VAL JARVIS",
    category: "Desktop tool · AI assistant",
    description:
      "A local-first AI voice assistant for Windows 11. The AI, speech-to-text, voice and wake word all run on the laptop, with the microphone off by default and risky actions needing a click.",
    highlights: ["Python", "Ollama", "Voice & wake word", "Privacy-first"],
    kind: "app",
    status: "in-progress",
    platformLabel: "Windows · Local app",
    action: { label: "", note: "Personal tool · Not public" },
  },
  {
    id: "business-intelligence",
    name: "GREAT VAL Business Intelligence",
    category: "Internal tool · Analytics",
    description:
      "A decision-support module that brings together financial records, application metrics, dashboards and reports, with insights that can be traced back to the underlying data.",
    highlights: ["Node.js", "SQLite", "No npm dependencies", "Traceable insights"],
    kind: "app",
    status: "in-progress",
    platformLabel: "Internal module",
    action: { label: "", note: "Internal tool · Not public" },
  },
  {
    id: "great-val-hq",
    name: "GREAT VAL HQ",
    category: "Platform · Architecture",
    description:
      "A central command and integration platform designed to connect the GREAT VAL apps, while each app keeps working on its own if HQ is offline. Currently at the design stage.",
    highlights: ["Ecosystem architecture", "Integration API design", "Design stage"],
    kind: "app",
    status: "in-progress",
    platformLabel: "Platform · Design stage",
    action: { label: "", note: "Internal · Not public" },
  },
  {
    id: "great-val",
    name: "GREAT VAL",
    category: "Personal brand & portfolio",
    description:
      "This site: a dark editorial portfolio with scroll-driven motion, glass surfaces, and a mobile-first layout.",
    url: "https://greatval-site.vercel.app",
    highlights: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    isThisSite: true,
  },
];
