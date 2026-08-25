export type Division = "education" | "technology";
export type Mode = "Online" | "Physical" | "Hybrid";

export type Course = {
  slug: string;
  name: string;
  division: Division;
  description: string;
  mode: Mode;
  /** Omit when pricing isn't confirmed — never invent a figure. */
  priceFrom?: number;
  href: string;
};

// Pricing is illustrative only where present.
// TODO: confirm real, current pricing before launch — omit priceFrom for any course without a confirmed figure.
export const featuredCourses: Course[] = [
  {
    slug: "jamb-utme-intensive",
    name: "JAMB/UTME Intensive",
    division: "education",
    description: "Full-syllabus coverage with weekly CBT mock exams.",
    mode: "Hybrid",
    priceFrom: 25000,
    href: "/education/exam-preparation/jamb",
  },
  {
    slug: "waec-neco-revision",
    name: "WAEC/NECO Revision",
    division: "education",
    description: "Subject-focused revision built around the WASSCE syllabus.",
    mode: "Physical",
    priceFrom: 20000,
    href: "/education/exam-preparation/waec",
  },
  {
    slug: "web-development-foundations",
    name: "Web Development Foundations",
    division: "technology",
    description: "HTML, CSS, JavaScript and a deployed portfolio project.",
    mode: "Hybrid",
    priceFrom: 45000,
    href: "/technology/web-development",
  },
  {
    slug: "data-analytics-bootcamp",
    name: "Data Analytics Bootcamp",
    division: "technology",
    description: "Excel, SQL and dashboarding for real business questions.",
    mode: "Online",
    href: "/technology/data-analytics",
  },
  {
    slug: "ui-ux-design-studio",
    name: "UI/UX Design Studio",
    division: "technology",
    description: "Research, wireframes and a shippable case study.",
    mode: "Hybrid",
    href: "/technology/ui-ux-design",
  },
  {
    slug: "post-utme-fast-track",
    name: "Post-UTME Fast-Track",
    division: "education",
    description: "Institution-specific prep in the screening lead-up window.",
    mode: "Physical",
    href: "/education/exam-preparation/post-utme",
  },
];
