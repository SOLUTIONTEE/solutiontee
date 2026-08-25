export type Resource = {
  title: string;
  description: string;
  href: string;
};

// TODO: replace with real downloadable resources / study material links before launch.
export const featuredResources: Resource[] = [
  {
    title: "JAMB Syllabus Checklist",
    description: "A topic-by-topic checklist to track your revision coverage.",
    href: "/resources/jamb-syllabus-checklist",
  },
  {
    title: "WAEC Past Questions Pack",
    description: "Curated past questions across core WASSCE subjects.",
    href: "/resources/waec-past-questions",
  },
  {
    title: "Beginner's Guide to Web Development",
    description: "A starting roadmap for learners new to building for the web.",
    href: "/resources/web-development-beginners-guide",
  },
];
