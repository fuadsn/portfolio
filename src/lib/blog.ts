import { parseFrontmatter } from "./frontmatter";

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
}

const postFiles = import.meta.glob("@/content/blog/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function parsePost(filePath: string, raw: string): BlogPost {
  const { data, content } = parseFrontmatter(raw);
  const slug = filePath.split("/").pop()!.replace(".md", "");

  return {
    slug,
    title: data.title ?? slug,
    date: data.date ?? "",
    excerpt: data.excerpt ?? "",
    content,
  };
}

export function getAllPosts(): BlogPost[] {
  return Object.entries(postFiles)
    .map(([path, raw]) => parsePost(path, raw))
    .sort((a, b) => (a.date > b.date ? -1 : 1));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function formatPostDate(date: string): string {
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
