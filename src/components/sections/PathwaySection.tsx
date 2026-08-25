import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import PathwayCard from "@/components/cards/PathwayCard";
import type { PathwayFeature } from "@/data/pathways";

type PathwaySectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  features: PathwayFeature[];
  ctaLabel: string;
  ctaHref: string;
  bg?: "white" | "neutral";
};

export default function PathwaySection({
  id,
  eyebrow,
  title,
  description,
  features,
  ctaLabel,
  ctaHref,
  bg = "white",
}: PathwaySectionProps) {
  return (
    <section id={id} className={bg === "neutral" ? "bg-neutral" : "bg-white"}>
      <Container className="py-14 sm:py-20">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
          <div className="shrink-0">
            <Button href={ctaHref} variant="outline-navy">
              {ctaLabel}
            </Button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <PathwayCard key={feature.title} {...feature} />
          ))}
        </div>
      </Container>
    </section>
  );
}
