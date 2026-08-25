import type { Mode } from "./courses";

export type Cohort = {
  program: string;
  startDate: string; // ISO date
  mode: Mode;
};

// Illustrative cohort dates — TODO: replace with confirmed intake schedule before launch.
export const upcomingCohorts: Cohort[] = [
  { program: "JAMB/UTME Intensive", startDate: "2026-09-07", mode: "Hybrid" },
  { program: "WAEC/NECO Revision", startDate: "2026-09-14", mode: "Physical" },
  {
    program: "Web Development Foundations",
    startDate: "2026-09-21",
    mode: "Hybrid",
  },
  {
    program: "Data Analytics Bootcamp",
    startDate: "2026-10-05",
    mode: "Online",
  },
  {
    program: "Post-UTME Fast-Track",
    startDate: "2026-10-12",
    mode: "Physical",
  },
];
