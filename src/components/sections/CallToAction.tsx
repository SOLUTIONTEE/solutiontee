import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function CallToAction() {
  return (
    <section className="bg-navy">
      <Container className="flex flex-col items-center gap-6 py-16 text-center sm:py-20">
        <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
          Learn. Think. Solve.
        </h2>
        <p className="max-w-xl text-base text-white/80 sm:text-lg">
          Whether you&apos;re preparing for JAMB, WAEC, NECO or Post-UTME, or
          building the digital skills to go with it, SolutionTee has a
          program ready for you.
        </p>
        <Button href="/get-started" variant="amber">
          Start with SolutionTee
        </Button>
      </Container>
    </section>
  );
}
