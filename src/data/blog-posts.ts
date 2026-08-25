export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Education" | "Technology";
  date: string; // ISO date
};

// Sample posts for the preview component's data shape.
// TODO: replace with live posts once the blog/CMS data source is connected.
export const blogPosts: BlogPost[] = [
  {
    slug: "jamb-utme-registration-what-to-know",
    title: "JAMB/UTME Registration: What This Year's Candidates Need to Know",
    excerpt:
      "Key dates, subject combinations and common registration mistakes to avoid before the portal closes.",
    category: "Education",
    date: "2026-08-10",
  },
  {
    slug: "why-lagos-learners-are-picking-up-tech-skills",
    title: "Why More Lagos Students Are Pairing WAEC Prep With Tech Skills",
    excerpt:
      "How exam preparation and practical digital training work together to widen post-secondary options.",
    category: "Technology",
    date: "2026-08-03",
  },
  {
    slug: "post-utme-screening-checklist",
    title: "A Practical Post-UTME Screening Checklist",
    excerpt:
      "Documents, timing and subject-specific prep to walk into screening day prepared, not anxious.",
    category: "Education",
    date: "2026-07-22",
  },
];
