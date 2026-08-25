import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const offerings = [
  {
    title: "Syllabus-aligned classes",
    description: "JAMB, WAEC, NECO and Post-UTME, taught to the exact exam syllabus.",
  },
  {
    title: "Weekly CBT mock exams",
    description: "Timed, computer-based practice that mirrors the real exam format.",
  },
  {
    title: "Past questions & study notes",
    description: "Structured materials organised by subject and topic.",
  },
  {
    title: "Progress tracking",
    description: "Regular scoring so learners and parents can see real progress.",
  },
];

export default function ExamPreparation() {
  return (
    <section id="exam-preparation" className="bg-neutral">
      <Container className="grid grid-cols-1 gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Examination Preparation"
            title="JAMB, WAEC, NECO and Post-UTME, taught with structure"
            description="SolutionTee's exam-preparation classes are built around the exam, not around a generic curriculum — syllabus-first teaching, regular mock exams, and materials that stay current with each exam cycle."
          />
          <div className="mt-8">
            <Button href="/education/exam-preparation" variant="navy">
              Register for exam preparation
            </Button>
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {offerings.map((item) => (
            <li key={item.title} className="rounded-lg bg-white p-5">
              <h3 className="font-heading font-semibold text-base text-navy">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate">{item.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
