export type Testimonial = {
  name: string;
  program: string;
  quote: string;
};

// TODO: replace with real student outcomes — names, programs and quotes below
// are illustrative placeholders only and must not be presented as real results.
export const testimonials: Testimonial[] = [
  {
    name: "Placeholder Student A",
    program: "JAMB/UTME Intensive",
    quote:
      "The weekly mock exams made the real CBT feel familiar instead of stressful.",
  },
  {
    name: "Placeholder Student B",
    program: "Web Development Foundations",
    quote:
      "I went from not knowing what a tag was to shipping a small project I actually built myself.",
  },
  {
    name: "Placeholder Student C",
    program: "WAEC/NECO Revision",
    quote:
      "Having a structured weekly plan instead of cramming made revision manageable.",
  },
];

export type SuccessProfile = {
  name: string;
  outcome: string;
  program: string;
};

// TODO: replace with real student outcomes before launch — do not present as verified results.
export const successProfiles: SuccessProfile[] = [
  {
    name: "Placeholder Student A",
    program: "JAMB/UTME Intensive",
    outcome: "Improved mock CBT scores across a full revision cycle.",
  },
  {
    name: "Placeholder Student B",
    program: "Data Analytics Bootcamp",
    outcome: "Completed a portfolio dashboard project used in job applications.",
  },
  {
    name: "Placeholder Student C",
    program: "Post-UTME Fast-Track",
    outcome: "Went through screening preparation for a chosen institution.",
  },
];
