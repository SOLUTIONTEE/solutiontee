import type { Testimonial } from "@/data/testimonials";

export default function TestimonialCard({ name, program, quote }: Testimonial) {
  return (
    <figure className="flex h-full flex-col justify-between rounded-lg bg-neutral p-6">
      <blockquote className="text-navy">
        <p className="text-base leading-relaxed">&ldquo;{quote}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-5 border-t border-slate/15 pt-4">
        <p className="font-heading font-semibold text-sm text-navy">{name}</p>
        <p className="text-sm text-slate">{program}</p>
      </figcaption>
    </figure>
  );
}
