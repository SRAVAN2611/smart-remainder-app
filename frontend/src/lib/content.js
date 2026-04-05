import {
  AlarmClockCheck,
  BellRing,
  ChartNoAxesCombined,
  Layers3,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";

export const sectionLinks = [
  { id: "features", label: "Features" },
  { id: "how-it-works", label: "How it works" },
  { id: "demo", label: "Live demo" },
  { id: "analytics", label: "Analytics" },
  { id: "testimonials", label: "Testimonials" },
];

export const featureCards = [
  {
    title: "Adaptive reminder engine",
    description:
      "Create reminders with priority, context, and precise timing so your schedule feels intentionally curated instead of cluttered.",
    icon: AlarmClockCheck,
  },
  {
    title: "Toast-powered nudges",
    description:
      "Due reminders surface as elegant in-app notifications, giving your dashboard the feel of a live command center.",
    icon: BellRing,
  },
  {
    title: "Searchable memory lane",
    description:
      "Filter by urgency, status, or keywords to instantly find the task that matters when your day speeds up.",
    icon: SearchCheck,
  },
  {
    title: "Visual flow that tells a story",
    description:
      "Turn reminder data into cards, timelines, and scenes that feel more like product storytelling than a static utility.",
    icon: Workflow,
  },
  {
    title: "Analytics that spotlight momentum",
    description:
      "Track completions, upcoming commitments, and urgency distribution with charts designed for quick clarity.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Secure by default",
    description:
      "JWT authentication, protected routes, and isolated reminder data keep each user’s workspace focused and private.",
    icon: ShieldCheck,
  },
];

export const workflowSteps = [
  {
    step: "01",
    title: "Set the signal",
    description:
      "Create a reminder with a title, context, deadline, and priority so the system knows how much attention it deserves.",
  },
  {
    step: "02",
    title: "Let the scheduler watch the clock",
    description:
      "APScheduler scans for due reminders in the background and marks them as triggered right when the moment arrives.",
  },
  {
    step: "03",
    title: "See it surface in real time",
    description:
      "The dashboard polls your reminder feed and shows toast notifications the moment a reminder flips into view.",
  },
  {
    step: "04",
    title: "Review the rhythm",
    description:
      "Use charts, status cards, and timeline widgets to understand how your habits and workload evolve through the week.",
  },
];

export const demoReminders = [
  {
    title: "Call design mentor",
    time: "Today · 4:30 PM",
    priority: "high",
    status: "Triggered",
  },
  {
    title: "Send sprint recap",
    time: "Today · 7:00 PM",
    priority: "medium",
    status: "Pending",
  },
  {
    title: "Stretch + water break",
    time: "Tomorrow · 9:00 AM",
    priority: "low",
    status: "Pending",
  },
];

export const landingAnalytics = [
  { day: "Mon", reminders: 6, completed: 4 },
  { day: "Tue", reminders: 8, completed: 6 },
  { day: "Wed", reminders: 7, completed: 5 },
  { day: "Thu", reminders: 11, completed: 8 },
  { day: "Fri", reminders: 9, completed: 7 },
  { day: "Sat", reminders: 5, completed: 4 },
  { day: "Sun", reminders: 4, completed: 3 },
];

export const landingStats = [
  { label: "Notifications delivered", value: 92, suffix: "%" },
  { label: "Tasks completed on time", value: 148, suffix: "+" },
  { label: "Weekly planning lift", value: 37, suffix: "%" },
];

export const testimonials = [
  {
    quote:
      "It feels like a landing page and a productivity tool had a really talented child. Recruiters immediately noticed the polish.",
    name: "Maya Carter",
    role: "Frontend Engineer",
  },
  {
    quote:
      "The scroll storytelling sells the idea before the dashboard even appears. Then the actual reminder workflow backs it up.",
    name: "Karan Iyer",
    role: "Hackathon Finalist",
  },
  {
    quote:
      "I finally have a reminder app that looks premium and still gives me the analytics I need for personal planning.",
    name: "Leah Thompson",
    role: "Product Designer",
  },
  {
    quote:
      "The dashboard toasts for triggered reminders make the app feel alive instead of static. That little detail really stands out.",
    name: "Aarav Menon",
    role: "CS Student",
  },
];

export const authHighlights = [
  {
    title: "Immersive product story",
    description: "A long-scroll homepage that feels closer to Stripe than a classroom CRUD app.",
    icon: Sparkles,
  },
  {
    title: "Real reminder engine",
    description: "JWT auth, Flask APIs, Mongo persistence, and a scheduler that marks reminders when they are due.",
    icon: Layers3,
  },
  {
    title: "Recruiter-ready polish",
    description: "Glassmorphism, charts, smooth scroll, dark mode, and 3D visuals in one cohesive build.",
    icon: ChartNoAxesCombined,
  },
];
