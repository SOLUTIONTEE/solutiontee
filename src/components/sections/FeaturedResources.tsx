import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ResourceCard from "@/components/cards/ResourceCard";
import { featuredResources } from "@/data/resources";

export default function FeaturedResources() {
  return (
    <section id="resources" className="bg-neutral">
      <Container className="py-14 sm:py-20">
        <SectionHeading
          eyebrow="Featured Resources"
          title="Free study materials to get started"
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {featuredResources.map((resource) => (
            <ResourceCard key={resource.href} {...resource} />
          ))}
        </div>
      </Container>
    </section>
  );
}
