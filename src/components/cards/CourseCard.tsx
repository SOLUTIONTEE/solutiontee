import Link from "next/link";
import type { Course } from "@/data/courses";

const divisionLabel: Record<Course["division"], string> = {
  education: "Education",
  technology: "Technology",
};

function formatNaira(amount: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      href={course.href}
      className="flex flex-col rounded-lg border border-slate/15 bg-white p-6 transition-colors hover:border-blue focus-visible:border-blue"
    >
      <span
        className={`self-start rounded-full px-2.5 py-1 text-xs font-semibold ${
          course.division === "education"
            ? "bg-blue/10 text-blue"
            : "bg-navy/10 text-navy"
        }`}
      >
        {divisionLabel[course.division]}
      </span>
      <h3 className="mt-3 font-heading font-semibold text-lg text-navy">
        {course.name}
      </h3>
      <p className="mt-2 flex-1 text-sm text-slate">{course.description}</p>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="text-slate">{course.mode}</span>
        {course.priceFrom ? (
          <span className="font-semibold text-navy">
            from {formatNaira(course.priceFrom)}
          </span>
        ) : (
          <span className="text-slate/70">Contact for pricing</span>
        )}
      </div>
    </Link>
  );
}
