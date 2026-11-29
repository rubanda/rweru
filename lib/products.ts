import { masata } from "@/lib/brand";

export type Product = {
  slug: string;
  name: string;
  byline: string;
  tagline: string;
  description: string;
  href: string;
  displayUrl: string;
  image: string;
  attribution: string;
  status: "Live" | "In preview" | "Coming soon";
  category: string;
  highlights: string[];
};

/**
 * Products owned and operated by RweruSynapse — distinct from custom
 * software built for clients (see lib/use-cases.ts) and RWERU Labs
 * experiments (see app/research).
 */
export const products: Product[] = [
  {
    slug: "masata",
    name: masata.name,
    byline: masata.byline,
    tagline: "Church and ministry operations platform",
    description:
      "A multi-tenant platform that helps churches and ministries manage members, content, and events from one place. Masata already powers New Jerusalem Church's Rwanda and Luxembourg sites alongside GAG Church Rwanda.",
    href: masata.href,
    displayUrl: "masata.app",
    image: "/products/masata-screenshot.png",
    attribution: masata.attribution,
    status: "Live",
    category: "Platform",
    highlights: ["Multi-tenant", "Members & events", "Connected websites"],
  },
  {
    slug: "repra",
    name: "REPRA",
    byline: "REPRA by RWERU",
    tagline: "Gym coach and member workout management platform",
    description:
      "Multi-tenant SaaS for personal trainers and gym coaches — manage client rosters, build training programs, track member workouts and compliance reminders, maintain an exercise library, and handle monthly renewals.",
    href: "https://tonacoach.netlify.app",
    displayUrl: "tonacoach.netlify.app",
    image: "/work/repra.jpg",
    attribution: "REPRA is a product of RweruSynapse.",
    status: "Live",
    category: "Fitness SaaS",
    highlights: ["Client rosters", "Workout tracking", "Monthly renewals"],
  },
  {
    slug: "hesabu",
    name: "Hesabu",
    byline: "Hesabu by RWERU",
    tagline: "Retail POS, inventory, and EBM tax operations for Rwanda",
    description:
      "Multi-tenant shop and market management built for Rwandan businesses — point of sale, stock and supplier tracking, customer credits, expenses, multi-branch shifts, RRA EBM tax receipts, and daily closing.",
    href: "https://hesaburw.netlify.app",
    displayUrl: "hesaburw.netlify.app",
    image: "/work/hesabu.jpg",
    attribution: "Hesabu is a product of RweruSynapse.",
    status: "Live",
    category: "Retail SaaS",
    highlights: ["POS & inventory", "RRA EBM tax", "Multi-branch"],
  },
  {
    slug: "razorbook",
    name: "Razorbook",
    byline: "Razorbook by RWERU",
    tagline: "Mobile-first barbershop cashbook and staff payroll CMS",
    description:
      "Fast, mobile-first multi-tenant workspace for barbershops and grooming studios — record quick daily sales, monitor cash flow, log expenses, and track staff commissions and payroll.",
    href: "https://razorbook.netlify.app",
    displayUrl: "razorbook.netlify.app",
    image: "/work/razorbook.jpg",
    attribution: "Razorbook is a product of RweruSynapse.",
    status: "Live",
    category: "Operations SaaS",
    highlights: ["Quick sales", "Cash flow", "Staff payroll"],
  },
  {
    slug: "hema",
    name: "Hema",
    byline: "Hema by RWERU",
    tagline: "All-in-one household, budget, and family workspace",
    description:
      "A private home management platform for families — organize household budgets, bills, shopping lists, family calendars, health milestones, and shared memories in one calm workspace.",
    href: "/contact",
    displayUrl: "Preview · Request access",
    image: "/work/hema.jpg",
    attribution: "Hema is a product of RweruSynapse.",
    status: "In preview",
    category: "Lifestyle SaaS",
    highlights: ["Household budget", "Bills & shopping", "Family hub"],
  },
  {
    slug: "soundrent",
    name: "SoundRent",
    byline: "SoundRent by RWERU",
    tagline: "Event sound and electronics rental operations",
    description:
      "Operations software for event audio, stage lighting, and LED screen rental teams — track serialized and bulk equipment, quotes, dispatch and returns, maintenance logs, and MTN MoMo / RWF payments.",
    href: "/contact",
    displayUrl: "Preview · Request access",
    image: "/work/soundrent.jpg",
    attribution: "SoundRent is a product of RweruSynapse.",
    status: "In preview",
    category: "Rental SaaS",
    highlights: ["Gear inventory", "Quotes & dispatch", "MoMo & RWF billing"],
  },
];

export const upcomingProducts = [
  {
    name: "More tools in the pipeline",
    description:
      "We keep turning recurring operational workflows from African businesses and communities into focused software products. Join the community or newsletter to test early previews.",
  },
];
