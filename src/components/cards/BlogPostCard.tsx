import Link from "next/link";
import type { BlogPost } from "@/data/blog-posts";

export default function BlogPostCard({ slug, title, excerpt, category, date }: BlogPost) {
  const formattedDate = new Date(date).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Link
      href={`/blog/${slug}`}
      className="flex flex-col rounded-lg border border-slate/15 bg-white p-6 transition-colors hover:border-blue focus-visible:border-blue"
    >
      <div className="flex items-center gap-3 text-xs">
        <span
          className={`rounded-full px-2.5 py-1 font-semibold ${
            category === "Education" ? "bg-blue/10 text-blue" : "bg-navy/10 text-navy"
          }`}
        >
          {category}
        </span>
        <time dateTime={date} className="text-slate">
          {formattedDate}
        </time>
      </div>
      <h3 className="mt-3 font-heading font-semibold text-lg text-navy">{title}</h3>
      <p className="mt-2 text-sm text-slate">{excerpt}</p>
    </Link>
  );
}
