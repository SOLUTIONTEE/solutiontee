import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const modes = [
  {
    title: "Physical classes",
    location: "SolutionTee centre, Ipaja, Alimosho, Lagos",
    description:
      "Best for learners who focus better with in-person structure, want direct access to tutors, and prefer fixed CBT practice on-site.",
    points: [
      "In-person teaching and mock exams",
      "Direct tutor access during class",
      "Fixed weekly class schedule",
    ],
  },
  {
    title: "Online classes",
    location: "Live, instructor-led sessions",
    description:
      "Best for learners outside Ipaja/Alimosho, or those balancing classes with other commitments who still want a live, structured schedule.",
    points: [
      "Live sessions, not pre-recorded only",
      "Same syllabus and mock-exam schedule",
      "Access from anywhere with a stable connection",
    ],
  },
];

export default function LearningModel() {
  return (
    <section id="learning-model" className="bg-white">
      <Container className="py-14 sm:py-20">
        <SectionHeading
          eyebrow="Online + Physical"
          title="Choose the mode that fits how you learn"
          description="Both modes follow the same syllabus and assessment schedule — the difference is where and how you attend."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {modes.map((mode) => (
            <div key={mode.title} className="rounded-lg border border-slate/15 p-7">
              <h3 className="font-heading font-semibold text-xl text-navy">
                {mode.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-blue">{mode.location}</p>
              <p className="mt-3 text-sm text-slate">{mode.description}</p>
              <ul className="mt-4 space-y-2">
                {mode.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-navy">
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="m4 10 4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
