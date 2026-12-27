"use client";

import { useState } from "react";
import { PostRow } from "@/components/blog/PostRow";
import type { BlogCategory, BlogPost } from "@/content/blog";

type BlogPostListProps = {
  posts: readonly BlogPost[];
  showCategoryFilter: boolean;
};

const categories: ("All" | BlogCategory)[] = [
  "All",
  "Websites",
  "Apps",
  "Process",
];

export function BlogPostList({
  posts,
  showCategoryFilter,
}: BlogPostListProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<"All" | BlogCategory>("All");
  const filteredPosts =
    selectedCategory === "All"
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  if (posts.length === 0) {
    return null;
  }

  return (
    <div>
      {showCategoryFilter ? (
        <div
          aria-label="Filter posts by category"
          className="mb-6 flex flex-wrap gap-2"
          role="group"
        >
          {categories.map((category) => (
            <button
              aria-pressed={selectedCategory === category}
              className={`rounded-full border px-4 py-2 text-small font-semibold transition-[color,background-color,border-color,transform] motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none ${
                selectedCategory === category
                  ? "border-brand bg-brand text-brand-fg"
                  : "border-line bg-bg-raised text-muted hover:bg-bg-alt hover:text-fg"
              }`}
              key={category}
              onClick={() => setSelectedCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
      ) : null}

      {filteredPosts.length > 0 ? (
        <ul className="post-list" key={selectedCategory}>
          {filteredPosts.map((post) => (
            <li className="last:border-b last:border-line" key={post.slug}>
              <PostRow post={post} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="border-t border-line py-6 text-muted">
          No posts in this category.
        </p>
      )}
    </div>
  );
}
