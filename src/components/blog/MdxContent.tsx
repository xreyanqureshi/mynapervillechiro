import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import type { ComponentProps } from "react";

/** Branded renderers for MDX elements — keeps articles on-brand without a plugin. */
const components = {
  h2: (props: ComponentProps<"h2">) => (
    <h2 className="mt-12 font-display text-2xl text-navy-900 sm:text-3xl" {...props} />
  ),
  h3: (props: ComponentProps<"h3">) => (
    <h3 className="mt-8 font-display text-xl text-navy-900" {...props} />
  ),
  p: (props: ComponentProps<"p">) => (
    <p className="mt-4 leading-relaxed text-navy-700" {...props} />
  ),
  ul: (props: ComponentProps<"ul">) => (
    <ul className="mt-4 space-y-2 pl-5 [&>li]:list-disc [&>li]:marker:text-copper-500" {...props} />
  ),
  ol: (props: ComponentProps<"ol">) => (
    <ol className="mt-4 space-y-2 pl-5 [&>li]:list-decimal [&>li]:marker:text-copper-500" {...props} />
  ),
  li: (props: ComponentProps<"li">) => <li className="pl-1 text-navy-700" {...props} />,
  strong: (props: ComponentProps<"strong">) => (
    <strong className="font-semibold text-navy-900" {...props} />
  ),
  blockquote: (props: ComponentProps<"blockquote">) => (
    <blockquote
      className="my-7 border-l-2 border-copper-500 pl-5 font-display text-xl italic text-navy-800"
      {...props}
    />
  ),
  a: ({ href = "#", ...props }: ComponentProps<"a">) => {
    const external = /^https?:\/\//.test(href);
    const cls = "font-medium text-copper-700 underline underline-offset-2 hover:text-copper-800";
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...props} />
    ) : (
      <Link href={href} className={cls} {...props} />
    );
  },
  hr: () => <hr className="my-10 border-stone-300/70" />,
};

export function MdxContent({ source }: { source: string }) {
  return <MDXRemote source={source} components={components} />;
}
