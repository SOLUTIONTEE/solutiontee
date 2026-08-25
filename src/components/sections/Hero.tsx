import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import HeroVisual from "@/components/sections/HeroVisual";

export default function Hero() {
  return (
    <section className="bg-white">
      <Container className="grid grid-cols-1 items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="animate-fade-slide-up">
          <h1 className="font-heading text-4xl font-semibold leading-tight text-navy sm:text-5xl lg:text-6xl">
            Learn. Think. Solve.
          </h1>
          <p className="mt-5 max-w-lg text-base text-slate sm:text-lg">
            SolutionTee prepares students for JAMB, WAEC, NECO and Post-UTME
            with structured, exam-focused teaching — and builds practical
            digital skills in web development, data analytics, UI/UX and
            digital marketing, so learners leave ready for both admission and
            the world of work.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/education" variant="navy">
              Explore Education
            </Button>
            <Button href="/technology" variant="outline-navy">
              Explore Technology
            </Button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}
