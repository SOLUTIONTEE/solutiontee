export type MegaMenuLink = {
  label: string;
  href: string;
  description: string;
};

export type MegaMenuSection = {
  heading: string;
  links: MegaMenuLink[];
};

export const educationMenu: MegaMenuSection[] = [
  {
    heading: "Exam Preparation",
    links: [
      {
        label: "JAMB / UTME",
        href: "/education/exam-preparation/jamb",
        description: "CBT-focused prep for the UTME exam window.",
      },
      {
        label: "WAEC",
        href: "/education/exam-preparation/waec",
        description: "Subject-by-subject WASSCE preparation.",
      },
      {
        label: "NECO",
        href: "/education/exam-preparation/neco",
        description: "Structured NECO revision and mock exams.",
      },
      {
        label: "Post-UTME",
        href: "/education/exam-preparation/post-utme",
        description: "Institution-specific screening preparation.",
      },
    ],
  },
  {
    heading: "Admissions & Support",
    links: [
      {
        label: "Admission Guidance",
        href: "/education/admission-guidance",
        description: "Course, institution and change-of-course advice.",
      },
      {
        label: "CBT / Mock Exams",
        href: "/education/mock-exams",
        description: "Timed computer-based practice under exam conditions.",
      },
      {
        label: "Study Materials",
        href: "/education/study-materials",
        description: "Syllabus-aligned notes and past questions.",
      },
      {
        label: "Academic Tutoring",
        href: "/education/tutoring",
        description: "Ongoing subject tutoring outside exam season.",
      },
    ],
  },
];

export const technologyMenu: MegaMenuSection[] = [
  {
    heading: "Development",
    links: [
      {
        label: "Web Development",
        href: "/technology/web-development",
        description: "Front-end and back-end fundamentals to job-ready.",
      },
      {
        label: "Software Development",
        href: "/technology/software-development",
        description: "Programming fundamentals and applied projects.",
      },
    ],
  },
  {
    heading: "Data & Design",
    links: [
      {
        label: "Data Analytics",
        href: "/technology/data-analytics",
        description: "Spreadsheets, SQL and dashboards for real decisions.",
      },
      {
        label: "UI/UX Design",
        href: "/technology/ui-ux-design",
        description: "Research-led product design, portfolio-ready.",
      },
      {
        label: "Digital Marketing",
        href: "/technology/digital-marketing",
        description: "SEO, social and analytics for real campaigns.",
      },
    ],
  },
];

export const primaryNav = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "Admissions", href: "/admissions" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
