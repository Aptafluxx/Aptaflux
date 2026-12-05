import { readingTime, type BlogPost } from "@/content/blog";

type PostMetaProps = {
  className?: string;
  post: BlogPost;
  showAuthor?: boolean;
};

const dateFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function PostMeta({
  className = "",
  post,
  showAuthor = false,
}: PostMetaProps) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-3 gap-y-2 text-small text-muted ${className}`}
    >
      {showAuthor ? <span>By the Aptaflux team</span> : null}
      <span className="rounded-full border border-line px-3 py-1 text-fg">
        {post.category}
      </span>
      <time dateTime={post.date}>
        {dateFormatter.format(new Date(post.date))}
      </time>
      <span>{readingTime(post)} min read</span>
    </div>
  );
}
