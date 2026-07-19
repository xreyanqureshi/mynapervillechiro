import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { PostMeta } from "@/lib/blog";
import { formatDate } from "@/lib/blog";
import { SmartImage } from "@/components/ui/SmartImage";

const TONES = ["navy", "duo", "copper", "stone"] as const;

export function PostCard({ post, index = 0 }: { post: PostMeta; index?: number }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-stone-300/70 bg-stone-50 shadow-soft transition-all duration-300 ease-spring hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <SmartImage
          fill
          tone={TONES[index % TONES.length]}
          alt={post.title}
          label={post.category}
          rounded="rounded-none"
          sizes="(max-width: 768px) 100vw, 33vw"
          className="transition-transform duration-500 ease-spring group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-stone-50/90 px-3 py-1 text-xs font-semibold text-navy-800 backdrop-blur">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl text-navy-900 transition-colors group-hover:text-copper-700">
          {post.title}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-navy-600">{post.description}</p>
        <div className="mt-5 flex items-center justify-between border-t border-stone-300/70 pt-4 text-xs text-navy-600">
          <span>{formatDate(post.date)}</span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" aria-hidden /> {post.readingTime} min read
            <ArrowUpRight className="ml-1 h-3.5 w-3.5 text-copper-600 transition-transform duration-300 ease-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}
