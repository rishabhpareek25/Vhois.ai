import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");
const SITE_URL = "https://www.vhoisai.in";
const OG_IMAGE = `${SITE_URL}/og-card.png`;

const STATIC_ROUTES = [
  {
    path: "/",
    title: "Vhois AI | Conversation Intelligence for Calls & Meetings",
    description:
      "Vhois AI turns calls, virtual meetings, and physical rooms into searchable, auditable intelligence. 100% call QA and diarization-first Hinglish speech intelligence.",
    priority: "1.0",
    changefreq: "weekly",
  },
  {
    path: "/about",
    title: "About Us | Vhois AI",
    description:
      "Not just calls: Vhois AI is the single conversation intelligence platform for every call, meeting, boardroom, and in-person interaction across your organization.",
    priority: "0.9",
    changefreq: "monthly",
  },
  {
    path: "/pricing",
    title: "Pricing | Vhois AI",
    description:
      "Enterprise plans for Vhois AI conversation intelligence. Contact us for tailored pricing.",
    priority: "0.9",
    changefreq: "monthly",
  },
  {
    path: "/contact",
    title: "Contact | Vhois AI",
    description:
      "Talk to Vhois AI about call intelligence, meeting intelligence, product demos, integrations, and partnerships.",
    priority: "0.9",
    changefreq: "monthly",
  },
  {
    path: "/agent-intelligence",
    title: "Agent Intelligence | Vhois AI",
    description:
      "100% automated call center QA auditing, compliance verification, and agent coaching for Indian contact centers.",
    priority: "0.8",
    changefreq: "weekly",
  },
  {
    path: "/platform",
    title: "Platform | Vhois AI",
    description:
      "Omnichannel speech ingestion, diarization-first separation, multilingual ASR, and enterprise integrations.",
    priority: "0.8",
    changefreq: "monthly",
  },
  {
    path: "/use-cases",
    title: "Use Cases | Vhois AI",
    description:
      "Conversation intelligence for contact centers, BFSI, B2B sales, enterprise meetings, and legal workflows.",
    priority: "0.8",
    changefreq: "monthly",
  },
  {
    path: "/technology",
    title: "Technology | Vhois AI",
    description:
      "Acoustic noise shielding, biometric speaker separation, and Hinglish code-switched intelligence.",
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/developers",
    title: "Developers | Vhois AI",
    description:
      "Vhois AI API and integration platform for calls, meetings, and enterprise speech workflows.",
    priority: "0.7",
    changefreq: "monthly",
  },
  {
    path: "/blog",
    title: "Insights & Blog | Vhois AI",
    description:
      "Research, architecture guides, and benchmarks on speaker diarization, Hinglish speech intelligence, and 100% contact center QA.",
    priority: "0.9",
    changefreq: "weekly",
  },
  {
    path: "/privacy",
    title: "Privacy Policy | Vhois AI",
    description: "Privacy Policy for Vhois AI conversation intelligence services.",
    priority: "0.5",
    changefreq: "yearly",
  },
  {
    path: "/terms",
    title: "Terms of Service | Vhois AI",
    description: "Terms of Service for Vhois AI conversation intelligence services.",
    priority: "0.5",
    changefreq: "yearly",
  },
];

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function injectRouteHead(
  templateHtml,
  { routePath, title, description, ogType = "website", ogImage = OG_IMAGE }
) {
  const canonicalUrl = routePath === "/" ? `${SITE_URL}/` : `${SITE_URL}${routePath}`;
  let out = templateHtml;

  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  out = out.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeAttr(description)}" />`
  );
  out = out.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  out = out.replace(
    /<meta property="og:type" content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${ogType}" />`
  );
  out = out.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  out = out.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeAttr(title)}" />`
  );
  out = out.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeAttr(description)}" />`
  );
  out = out.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeAttr(title)}" />`
  );
  out = out.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`
  );
  out = out.replace(
    /<meta property="og:image" content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${escapeAttr(ogImage)}" />`
  );
  out = out.replace(
    /<meta name="twitter:image" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`
  );
  return out;
}

function toAbsoluteImageUrl(coverImage) {
  if (!coverImage) return OG_IMAGE;
  if (/^https?:\/\//i.test(coverImage)) return coverImage;
  const normalized = coverImage.startsWith("/") ? coverImage : `/${coverImage}`;
  return `${SITE_URL}${normalized}`;
}

async function run() {
  const templateHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
  const entryPath = pathToFileURL(path.join(ssrDir, "entry-server.js")).href;
  const { renderRoute, ALL_BLOG_POSTS = [] } = await import(entryPath);

  const blogRoutes = ALL_BLOG_POSTS.map((post) => ({
    path: `/blog/${post.slug}`,
    title: `${post.title} | Vhois AI`,
    description: post.description,
    ogType: "article",
    ogImage: toAbsoluteImageUrl(post.coverImage),
    priority: "0.8",
    changefreq: "monthly",
    lastmod: post.publishedAt,
  }));

  const allRoutes = [...STATIC_ROUTES, ...blogRoutes];
  const today = new Date().toISOString().slice(0, 10);

  for (const route of allRoutes) {
    const appHtml = renderRoute(route.path);
    const withHead = injectRouteHead(templateHtml, {
      routePath: route.path,
      title: route.title,
      description: route.description,
      ogType: route.ogType || "website",
      ogImage: route.ogImage || OG_IMAGE,
    });

    const finalHtml = withHead.replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`
    );

    const outPath =
      route.path === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, route.path.slice(1), "index.html");

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, finalHtml, "utf8");
    console.log(`Prerendered: ${route.path} → ${path.relative(rootDir, outPath)}`);
  }

  // Generate fresh sitemap.xml including all blog posts
  const sitemapUrls = allRoutes
    .map((r) => {
      const loc = r.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${r.path}`;
      const lastmod = r.lastmod || today;
      return `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod><changefreq>${r.changefreq}</changefreq><priority>${r.priority}</priority></url>`;
    })
    .join("\n");

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`;
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");
  fs.writeFileSync(path.join(rootDir, "public", "sitemap.xml"), sitemapXml, "utf8");

  // Append published blog articles to dist/llms.txt for AI crawlers
  const baseLlmsPath = path.join(rootDir, "public", "llms.txt");
  if (fs.existsSync(baseLlmsPath) && ALL_BLOG_POSTS.length > 0) {
    const baseLlms = fs.readFileSync(baseLlmsPath, "utf8").trimEnd();
    const postLines = ALL_BLOG_POSTS.map(
      (p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.directAnswer || p.description}`
    ).join("\n");
    fs.writeFileSync(path.join(distDir, "llms.txt"), `${baseLlms}\n${postLines}\n`, "utf8");
  }

  // Clean up temporary SSR bundle
  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`Generated sitemap.xml (${allRoutes.length} URLs) and llms.txt cleanly.`);
}

run().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
