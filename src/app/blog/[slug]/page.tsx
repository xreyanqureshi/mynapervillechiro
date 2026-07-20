import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { getAllPosts, getPost, formatDate } from "@/lib/blog";
import { SITE } from "@/lib/site";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/layout/CTASection";
import { PostCard } from "@/components/blog/PostCard";
import { MdxContent } from "@/components/blog/MdxContent";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${post.slug}`,
      siteName: SITE.name,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: [post.author],
      images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: post.title }],
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const related = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd(post),
          breadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Blog", url: "/blog" },
            { name: post.title, url: `/blog/${post.slug}` },
          ]),
        ]}
      />

      {/* Article header */}
      <header className="grain relative isolate overflow-hidden bg-navy-900 pt-[calc(var(--ann-h,0px)+4.5rem+3rem)] text-stone-100">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_80%_-10%,rgba(72,120,144,0.18),transparent_55%)]"
        />
        <Container className="pb-16 pt-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-stone-400 transition-colors hover:text-copper-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> All articles
          </Link>
          <span className="eyebrow !text-copper-400 mt-6">{post.category}</span>
          <h1 className="mt-4 max-w-3xl text-display-md text-stone-50 text-balance">{post.title}</h1>
          <p className="mt-5 max-w-2xl text-pretty text-lg text-stone-300">{post.description}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-stone-400">
            <span className="font-medium text-stone-200">{post.author}</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" aria-hidden /> {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden /> {post.readingTime} min read
            </span>
          </div>
        </Container>
      </header>

      {/* Body */}
      <Section tone="stone">
        <article className="mx-auto max-w-prose text-[1.05rem]">
          <MdxContent source={post.content} />

          {post.tags.length > 0 && (
            <div className="mt-12 flex flex-wrap gap-2 border-t border-stone-300/70 pt-8">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-stone-300 bg-stone-100 px-3 py-1 text-xs font-medium text-navy-600"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Author note */}
          <div className="mt-10 rounded-3xl bg-navy-900 p-7 text-stone-200">
            <p className="text-xs font-semibold uppercase tracking-label text-copper-400">Written by</p>
            <p className="mt-2 font-display text-xl text-stone-50">{SITE.doctor.name}, {SITE.doctor.credentials}</p>
            <p className="mt-2 text-sm leading-relaxed text-stone-400">
              Founder of {SITE.name} in Naperville, IL. Dr. Tushar combines chiropractic care with
              rehab to fix the root cause — slower, smarter, stronger.
            </p>
          </div>
        </article>
      </Section>

      {/* Related */}
      {related.length > 0 && (
        <Section tone="cream">
          <h2 className="font-display text-display-sm text-navy-900">Keep reading</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <PostCard post={p} index={i} />
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <CTASection />
    </>
  );
}
