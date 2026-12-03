export type BlogCategory = "Websites" | "Apps" | "Process";

export type BlogBlock =
  | { type: "h2" | "h3" | "p" | "quote"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "callout"; title: string; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: BlogCategory;
  date: string;
  updated?: string;
  solution: "conversion-engine" | "business-automation" | "digital-platforms";
  draft: boolean;
  blocks: BlogBlock[];
};

const allPosts: BlogPost[] = [
  {
    slug: "website-placeholder",
    title: "Replace with real copy",
    description: "Replace with real copy",
    category: "Websites",
    date: "2026-12-03T12:00:00.000Z",
    solution: "conversion-engine",
    draft: true,
    blocks: [{ type: "p", text: "Replace with real copy" }],
  },
  {
    slug: "process-placeholder",
    title: "Replace with real copy",
    description: "Replace with real copy",
    category: "Process",
    date: "2026-11-26T12:00:00.000Z",
    solution: "business-automation",
    draft: true,
    blocks: [{ type: "p", text: "Replace with real copy" }],
  },
];

export const posts = allPosts
  .filter((post) => !post.draft)
  .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

export function getPost(slug: string) {
  return allPosts.find((post) => post.slug === slug);
}

export function getRelated(slug: string, count = 2) {
  return posts.filter((post) => post.slug !== slug).slice(0, count);
}

export function readingTime(post: BlogPost) {
  const text = post.blocks
    .map((block) => {
      if ("text" in block) {
        return "title" in block ? `${block.title} ${block.text}` : block.text;
      }

      return block.items.join(" ");
    })
    .join(" ");
  const wordCount = text.match(/\S+/g)?.length ?? 0;

  return Math.max(1, Math.ceil(wordCount / 200));
}
