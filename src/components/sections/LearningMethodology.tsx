import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  {
    step: "01",
    title: "Structure",
    description:
      "Each program is broken into weekly topics or modules, aligned to the exam syllabus for Education courses, and to a project milestone for Technology courses.",
  },
  {
    step: "02",
    title: "Pacing",
    description:
      "Cohorts run on a fixed weekly schedule with set class days, so learners know exactly what's covered and when — no open-ended, self-paced drift.",
  },
  {
    step: "03",
    title: "Assessment",
    description:
      "Education learners sit regular CBT mock exams; Technology learners submit project checkpoints. Both get scored feedback, not just a completion mark.",
  },
];

export default function LearningMethodology() {
  return (
    <section id="methodology" className="bg-neutral">
      <Container className="py-14 sm:py-20">
        <SectionHeading
          eyebrow="Learning Methodology"
          title="How SolutionTee teaches"
          description="A consistent structure across both divisions, adapted to what each subject actually needs."
        />

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {steps.map((item) => (
            <div key={item.step}>
              <span className="font-heading text-3xl font-semibold text-blue/40">
                {item.step}
              </span>
              <h3 className="mt-2 font-heading font-semibold text-lg text-navy">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate">{item.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
