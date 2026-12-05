"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  readingTime,
  type BlogCategory,
  type BlogPost,
} from "@/content/blog";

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

const dateFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "long",
  timeZone: "UTC",
});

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
              className={`rounded-full border px-4 py-2 text-small font-semibold transition-colors ${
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
        <ul>
          {filteredPosts.map((post) => (
            <li className="border-t border-line last:border-b" key={post.slug}>
              <Link
                className="group grid gap-4 py-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center"
                href={`/blog/${post.slug}`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-small text-muted">
                    <span className="font-semibold text-brand">
                      {post.category}
                    </span>
                    <span>{dateFormatter.format(new Date(post.date))}</span>
                    <span>{readingTime(post)} min read</span>
                  </div>
                  <h3 className="mt-2 font-body text-h3 font-bold tracking-[-0.02em] transition-colors group-hover:text-brand">
                    {post.title}
                  </h3>
                  <p className="mt-2 max-w-[70ch] text-body leading-relaxed text-muted">
                    {post.description}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="text-brand transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  size={22}
                />
              </Link>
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
