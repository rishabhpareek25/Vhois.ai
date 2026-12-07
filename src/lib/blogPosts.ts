export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  targetKeyword?: string;
  category: string;
  coverImage: string;
  directAnswer: string;
  author: string;
  publishedAt: string;
  readTime: string;
  faqs: BlogFaq[];
  body: string;
}

function unquote(val: string): string {
  const s = val.trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1);
  }
  return s;
}

function parseFrontmatter(raw: string, fallbackSlug: string): BlogPost {
  const normalized = raw.replace(/\r\n/g, "\n");
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    return {
      slug: fallbackSlug,
      title: fallbackSlug,
      description: "",
      category: "Insights",
      coverImage: "/og-image.png",
      directAnswer: "",
      author: "Vhois AI Editorial Team",
      publishedAt: "2026-12-01",
      readTime: "4 min read",
      faqs: [],
      body: normalized.trim(),
    };
  }

  const yaml = match[1];
  const body = match[2].trim();
  const meta: Record<string, string> = {};
  const faqs: BlogFaq[] = [];

  const lines = yaml.split("\n");
  let inFaqs = false;
  let currentFaq: Partial<BlogFaq> | null = null;

  for (const line of lines) {
    if (/^faqs:\s*$/.test(line)) {
      inFaqs = true;
      continue;
    }

    if (inFaqs) {
      const qMatch = line.match(/^\s*-\s*question:\s*(.+)$/);
      const aMatch = line.match(/^\s*answer:\s*(.+)$/);
      if (qMatch) {
        if (currentFaq?.question && currentFaq?.answer) {
          faqs.push({ question: currentFaq.question, answer: currentFaq.answer });
        }
        currentFaq = { question: unquote(qMatch[1]) };
        continue;
      }
      if (aMatch && currentFaq) {
        currentFaq.answer = unquote(aMatch[1]);
        continue;
      }
      if (/^[a-zA-Z0-9_]+:/.test(line)) {
        if (currentFaq?.question && currentFaq?.answer) {
          faqs.push({ question: currentFaq.question, answer: currentFaq.answer });
        }
        currentFaq = null;
        inFaqs = false;
      } else {
        continue;
      }
    }

    const kv = line.match(/^([a-zA-Z0-9_]+):\s*(.*)$/);
    if (kv) {
      meta[kv[1]] = unquote(kv[2]);
    }
  }

  if (currentFaq?.question && currentFaq?.answer) {
    faqs.push({ question: currentFaq.question, answer: currentFaq.answer });
  }

  return {
    slug: meta.slug || fallbackSlug,
    title: meta.title || fallbackSlug,
    description: meta.description || meta.directAnswer || "",
    targetKeyword: meta.targetKeyword,
    category: meta.category || "Insights",
    coverImage: meta.coverImage || "/og-image.png",
    directAnswer: meta.directAnswer || "",
    author: meta.author || "Vhois AI Editorial Team",
    publishedAt: meta.publishedAt || "2026-12-01",
    readTime: meta.readTime || "5 min read",
    faqs,
    body,
  };
}

const rawModules = import.meta.glob("../../content/blog/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export const ALL_BLOG_POSTS: BlogPost[] = Object.entries(rawModules)
  .map(([filePath, raw]) => {
    const filename = filePath.split("/").pop()?.replace(/\.md$/, "") || "post";
    return parseFrontmatter(raw, filename);
  })
  .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return ALL_BLOG_POSTS.find((p) => p.slug === slug);
}
