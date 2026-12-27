import Link from "next/link";
import type { BlogPost } from "@/content/blog";
import { BlogArrowCircle } from "@/components/blog/BlogArrowCircle";
import { PostMeta } from "@/components/blog/PostMeta";

type PostRowProps = {
  post: BlogPost;
};

export function PostRow({ post }: PostRowProps) {
  return (
    <Link
      className="row-tint group grid grid-cols-1 items-center gap-y-3 border-t border-line py-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:grid-cols-[200px_minmax(0,1fr)_36px] md:gap-x-6"
      href={`/blog/${post.slug}`}
    >
      <div className="flex min-w-0 items-center justify-between gap-3 md:contents">
        <PostMeta
          className="min-w-0 gap-x-2 md:col-start-1 md:row-start-1 md:flex-col md:items-start md:gap-2"
          post={post}
        />
        <BlogArrowCircle className="shrink-0 md:col-start-3 md:row-start-1 md:justify-self-end" />
      </div>
      <div className="min-w-0 md:col-start-2 md:row-start-1">
        <h3 className="font-body text-[24px] font-bold leading-tight tracking-[-0.02em] text-fg transition-colors group-hover:text-brand [[data-theme=dark]_.group:hover_&]:text-accent group-focus-visible:text-brand [[data-theme=dark]_.group:focus-visible_&]:text-accent motion-reduce:transition-none">
          {post.title}
        </h3>
        <p className="mt-2 max-w-[60ch] text-body leading-relaxed text-muted">
          {post.description}
        </p>
      </div>
    </Link>
  );
}
