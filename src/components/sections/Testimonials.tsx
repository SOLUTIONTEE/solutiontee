import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import TestimonialCard from "@/components/cards/TestimonialCard";
import { testimonials } from "@/data/testimonials";

// TODO: replace with real testimonials before launch — structurally complete,
// content is placeholder only (see src/data/testimonials.ts).
export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-neutral">
      <Container className="py-14 sm:py-20">
        <SectionHeading eyebrow="Testimonials" title="What learners say" align="center" />

        <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="w-[85%] shrink-0 snap-center sm:w-auto"
            >
              <TestimonialCard {...testimonial} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
