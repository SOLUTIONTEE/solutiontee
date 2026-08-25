import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { upcomingCohorts } from "@/data/cohorts";

export default function UpcomingCohorts() {
  return (
    <section id="upcoming-classes" className="bg-white">
      <Container className="py-14 sm:py-20">
        <SectionHeading
          eyebrow="Upcoming Cohorts"
          title="Upcoming classes"
          description="Illustrative near-term start dates — confirm exact intake dates before enrolling."
        />

        <div className="mt-10 overflow-x-auto rounded-lg border border-slate/15">
          <table className="w-full min-w-[480px] text-left text-sm">
            <caption className="sr-only">Upcoming class cohorts, start dates and mode</caption>
            <thead className="bg-neutral text-xs font-semibold uppercase tracking-wide text-slate">
              <tr>
                <th scope="col" className="px-5 py-3">
                  Program
                </th>
                <th scope="col" className="px-5 py-3">
                  Start date
                </th>
                <th scope="col" className="px-5 py-3">
                  Mode
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate/10">
              {upcomingCohorts.map((cohort) => (
                <tr key={`${cohort.program}-${cohort.startDate}`}>
                  <td className="px-5 py-4 font-medium text-navy">{cohort.program}</td>
                  <td className="px-5 py-4 text-slate">
                    <time dateTime={cohort.startDate}>
                      {new Date(cohort.startDate).toLocaleDateString("en-NG", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </time>
                  </td>
                  <td className="px-5 py-4 text-slate">{cohort.mode}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
