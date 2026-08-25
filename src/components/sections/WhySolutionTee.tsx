import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const reasons = [
  {
    title: "Two paths, one place",
    description:
      "Exam preparation and technology training under one roof, so academic results and practical skills can grow together instead of competing for a learner's time.",
  },
  {
    title: "Structured, exam-first teaching",
    description:
      "Classes are built around the actual JAMB, WAEC, NECO and Post-UTME syllabus and marking scheme, not a generic curriculum.",
  },
  {
    title: "Online and physical flexibility",
    description:
      "Learn from our Ipaja centre or online, and move between the two as circumstances change.",
  },
  {
    title: "Technology-forward approach",
    description:
      "CBT-style mock exams, digital study materials and a technology track that reflects how learners will actually work after school.",
  },
];

export default function WhySolutionTee() {
  return (
    <section id="why-solutiontee" className="bg-white">
      <Container className="py-14 sm:py-20">
        <SectionHeading
          eyebrow="Why SolutionTee"
          title="Built to move learners forward, not just fill a term"
          align="center"
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <div key={reason.title} className="rounded-lg border border-slate/15 p-6">
              <h3 className="font-heading font-semibold text-base text-navy">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm text-slate">{reason.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
