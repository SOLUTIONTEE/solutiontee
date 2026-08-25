import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { successProfiles } from "@/data/testimonials";

// TODO: replace with real student outcomes before launch — the profiles below
// are structural placeholders only, not verified results.
export default function StudentSuccess() {
  return (
    <section id="student-success" className="bg-neutral">
      <Container className="py-14 sm:py-20">
        <SectionHeading
          eyebrow="Student Success"
          title="Learners working toward real outcomes"
          description="Illustrative profiles shown here to demonstrate the format — replace with verified student outcomes before launch."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {successProfiles.map((profile) => (
            <div key={profile.name} className="rounded-lg bg-white p-6">
              <p className="font-heading font-semibold text-base text-navy">
                {profile.name}
              </p>
              <p className="text-sm text-blue">{profile.program}</p>
              <p className="mt-3 text-sm text-slate">{profile.outcome}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
