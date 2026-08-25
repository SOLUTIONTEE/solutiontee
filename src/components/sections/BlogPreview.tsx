import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import BlogPostCard from "@/components/cards/BlogPostCard";
import { blogPosts } from "@/data/blog-posts";

// blogPosts currently ships 3 sample entries; swap the import for a live
// CMS/blog data source once one exists — this component only needs the
// same BlogPost[] shape.
export default function BlogPreview() {
  return (
    <section id="blog" className="bg-white">
      <Container className="py-14 sm:py-20">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="From the Blog" title="Latest updates and guides" />
          <div className="shrink-0">
            <Button href="/blog" variant="outline-navy">
              Visit the blog
            </Button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {blogPosts.map((post) => (
            <BlogPostCard key={post.slug} {...post} />
          ))}
        </div>
      </Container>
    </section>
  );
}
