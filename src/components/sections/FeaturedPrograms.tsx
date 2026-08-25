import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import CourseCard from "@/components/cards/CourseCard";
import { featuredCourses } from "@/data/courses";

export default function FeaturedPrograms() {
  return (
    <section id="programs" className="bg-neutral">
      <Container className="py-14 sm:py-20">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Featured Programs"
            title="Popular programs across both divisions"
            description="A mix of exam-preparation and technology programs, so you can see the full range at a glance."
          />
          <div className="shrink-0">
            <Button href="/courses" variant="outline-navy">
              View all courses
            </Button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCourses.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      </Container>
    </section>
  );
}
