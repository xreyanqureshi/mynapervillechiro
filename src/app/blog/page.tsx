import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import { getAllPosts } from "@/lib/blog";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/layout/CTASection";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PostCard } from "@/components/blog/PostCard";

export const metadata: Metadata = {
  title: "The Foundation Blog — Practical Advice for Pain & Movement",
  description:
    "Honest, jargon-free articles on back pain, headaches, injuries, and moving better — from Dr. Tushar Rawalji at Foundation Chiropractic in Naperville, IL.",
  alternates: { canonical: "/blog" },
  openGraph: openGraphFor("/blog"),
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Blog", url: "/blog" },
        ])}
      />

      <PageHero
        eyebrow="The Foundation blog"
        title="Straight talk on pain, movement & getting better."
        lede="No fear-mongering, no jargon, no miracle cures. Just practical, honest advice from the table — written to actually help you understand and care for your body."
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />

      <Section tone="stone">
        {posts.length === 0 ? (
          <p className="text-center text-navy-600">New articles are on the way — check back soon.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 0.08}>
                <PostCard post={post} index={i} />
              </Reveal>
            ))}
          </div>
        )}
      </Section>

      <CTASection
        eyebrow="Beyond the blog"
        title="Reading only gets you so far."
        lede="When you're ready for a plan built around your body — not a generic article — we're here. Book a first visit anytime."
      />
    </>
  );
}
