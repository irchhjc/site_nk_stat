import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import readingTime from "reading-time";

const BLOG_DIR = path.join(process.cwd(), "src/content/blog");

export type PostMeta = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  tags: string[];
  author: string;
  readingTime: string;
};

export type Post = PostMeta & { contentHtml: string };

function getSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md"));
}

export function getAllPosts(): PostMeta[] {
  const posts = getSlugs().map((filename) => {
    const slug = filename.replace(/\.md$/, "");
    const filePath = path.join(BLOG_DIR, filename);
    const { data, content } = matter(fs.readFileSync(filePath, "utf8"));

    return {
      slug,
      title: data.title,
      excerpt: data.excerpt,
      date: data.date,
      category: data.category,
      tags: data.tags ?? [],
      author: data.author ?? "NK STAT CONSULTING",
      readingTime: readingTime(content).text,
    } satisfies PostMeta;
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const filePath = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const { data, content } = matter(fs.readFileSync(filePath, "utf8"));
  const processed = await remark().use(html).process(content);

  return {
    slug,
    title: data.title,
    excerpt: data.excerpt,
    date: data.date,
    category: data.category,
    tags: data.tags ?? [],
    author: data.author ?? "NK STAT CONSULTING",
    readingTime: readingTime(content).text,
    contentHtml: processed.toString(),
  };
}

export function getAllCategories(): string[] {
  const posts = getAllPosts();
  return ["Tous", ...Array.from(new Set(posts.map((p) => p.category)))];
}
