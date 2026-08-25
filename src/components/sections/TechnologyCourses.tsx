import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const tracks = [
  {
    title: "Project-based learning",
    description: "Every track ends in a real, deployable project — not just exercises.",
  },
  {
    title: "Industry-relevant tools",
    description: "The same tools and workflows used in actual tech roles.",
  },
  {
    title: "Portfolio you can show",
    description: "Work you can point to in interviews and job applications.",
  },
  {
    title: "Beginner-friendly pacing",
    description: "No prior coding or design experience required to start.",
  },
];

export default function TechnologyCourses() {
  return (
    <section id="technology-courses" className="bg-white">
      <Container className="grid grid-cols-1 gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <ul className="order-2 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:order-1">
          {tracks.map((item) => (
            <li key={item.title} className="rounded-lg bg-neutral p-5">
              <h3 className="font-heading font-semibold text-base text-navy">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate">{item.description}</p>
            </li>
          ))}
        </ul>

        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Technology Training"
            title="Practical digital skills, taught for real jobs"
            description="Web development, software development, data analytics, UI/UX design and digital marketing — SolutionTee's technology track is built for learners who want skills they can use immediately, whether that's freelancing, a first tech role, or a stronger CV alongside their academic results."
          />
          <div className="mt-8">
            <Button href="/technology" variant="navy">
              Browse technology courses
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
