import { readingTime, type BlogPost } from "@/content/blog";

type PostMetaProps = {
  className?: string;
  post: BlogPost;
  showAuthor?: boolean;
};

const dateFormatter = new Intl.DateTimeFormat("en", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
  year: "numeric",
});

export function PostMeta({
  className = "",
  post,
  showAuthor = false,
}: PostMetaProps) {
  return (
    <div
      className={`flex ${showAuthor ? "flex-wrap" : "flex-nowrap"} items-center gap-x-2 gap-y-2 whitespace-nowrap text-small text-muted ${className}`}
    >
      {showAuthor ? (
        <span className="basis-full">By the Aptaflux team</span>
      ) : null}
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
