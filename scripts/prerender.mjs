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
    title: "VhoisAI | Enterprise Conversation Intelligence Platform",
    description:
      "VhoisAI helps businesses analyze 100% of sales calls, monitor customer conversations, identify missed revenue opportunities, and automate call QA with AI.",
    priority: "1.0",
    changefreq: "weekly",
  },
  {
    path: "/sales-call-analytics",
    title: "Sales Call Analytics Software & Revenue Intelligence | VhoisAI",
    description:
      "Analyze 100% of sales calls with AI. VhoisAI sales call analytics detects buying signals, pricing objections, missed follow-ups, and rep coaching moments.",
    priority: "0.95",
    changefreq: "weekly",
  },
  {
    path: "/ai-call-monitoring",
    title: "AI Call Monitoring & Automated Call QA Software | VhoisAI",
    description:
      "Replace 2% manual sampling with 100% AI call monitoring and automated call quality assurance software. Score every agent call, flag compliance breaches, and cut escalations.",
    priority: "0.95",
    changefreq: "weekly",
  },
  {
    path: "/indian-language-speech-analytics",
    title: "Indian Language & Hinglish Speech Analytics Software | VhoisAI",
    description:
      "Purpose-built Indian language speech analytics and Hinglish conversation intelligence. Handle mid-sentence code-switching, noisy call floors, and BFSI compliance cleanly.",
    priority: "0.95",
    changefreq: "weekly",
  },
  {
    path: "/about",
    title: "About VhoisAI | Enterprise Conversation Intelligence Company",
    description:
      "Learn how VhoisAI unifies phone calls, virtual meetings, and physical rooms into one enterprise conversation intelligence platform built for Indian and global teams.",
    priority: "0.9",
    changefreq: "monthly",
  },
  {
    path: "/pricing",
    title: "Pricing | Enterprise Conversation Intelligence Plans | VhoisAI",
    description:
      "Transparent enterprise pricing for VhoisAI sales call analytics, 100% automated call QA, and omnichannel conversation intelligence tailored to your volume and languages.",
    priority: "0.9",
    changefreq: "monthly",
  },
  {
    path: "/contact",
    title: "Book a Demo & Contact Enterprise Sales | VhoisAI",
    description:
      "Schedule a live demo of VhoisAI on your own sales or support recordings. Talk to our enterprise team about AI call monitoring, QA automation, and integrations.",
    priority: "0.9",
    changefreq: "monthly",
  },
  {
    path: "/agent-intelligence",
    title: "Agent Intelligence & Automated Call QA Software | VhoisAI",
    description:
      "Audit 100% of contact center calls automatically. VhoisAI Agent Intelligence detects revenue leaks, script violations, compliance risks, and coaching moments.",
    priority: "0.9",
    changefreq: "weekly",
  },
  {
    path: "/platform",
    title: "Conversation Intelligence Platform & Capabilities | VhoisAI",
    description:
      "Explore the VhoisAI platform: omnichannel speech capture, diarization-first speaker attribution, sales call analytics, and 100% automated call QA.",
    priority: "0.85",
    changefreq: "monthly",
  },
  {
    path: "/use-cases",
    title: "Conversation Intelligence Use Cases & Industries | VhoisAI",
    description:
      "See how B2B sales teams, contact centers, BFSI compliance desks, and field operations use VhoisAI for 100% call monitoring, QA, and revenue intelligence.",
    priority: "0.85",
    changefreq: "monthly",
  },
  {
    path: "/technology",
    title: "Speech Intelligence & Diarization Technology | VhoisAI",
    description:
      "Learn how VhoisAI delivers accurate speaker attribution, background noise resilience, and Hinglish code-switched conversation intelligence at enterprise scale.",
    priority: "0.75",
    changefreq: "monthly",
  },
  {
    path: "/developers",
    title: "Conversation Intelligence API & Integrations | VhoisAI",
    description:
      "Connect your dialers, cloud telephony, Zoom/Teams meetings, and CRMs to VhoisAI with production REST APIs, webhooks, and enterprise governance.",
    priority: "0.75",
    changefreq: "monthly",
  },
  {
    path: "/blog",
    title: "Conversation Intelligence & Sales Analytics Blog | VhoisAI",
    description:
      "Enterprise playbooks, buyer guides, and compliance checklists on conversation intelligence, sales call analytics, AI call QA, DPDP compliance, and Hinglish speech AI.",
    priority: "0.9",
    changefreq: "weekly",
  },
  {
    path: "/tools",
    title: "Free Conversation Intelligence & Call QA Tools | VhoisAI",
    description:
      "Free interactive tools for sales leaders and contact center QA managers: Call Center QA ROI Calculator, Sales Call Scorecard Builder, Platform Comparisons, and Security Trust Center.",
    priority: "0.9",
    changefreq: "weekly",
  },
  {
    path: "/tools/call-qa-roi-calculator",
    title: "Free Call Center QA Cost & ROI Calculator (INR & USD) | VhoisAI",
    description:
      "Calculate the real cost of manual call auditing, your unaudited call blindspot, and ROI of moving from 2% sampling to 100% automated AI call QA.",
    priority: "0.9",
    changefreq: "monthly",
  },
  {
    path: "/tools/sales-call-scorecard",
    title: "Free Sales Call Audit Scorecard & Call QA Template Builder | VhoisAI",
    description:
      "Grade sales, support, BFSI, or collections calls interactively and download a weighted CSV QA scorecard template for Excel or Google Sheets, free, no signup.",
    priority: "0.9",
    changefreq: "monthly",
  },
  {
    path: "/compare",
    title: "Compare Conversation Intelligence vs Call Recording & Manual QA | VhoisAI",
    description:
      "Objective 2026 buyer comparisons: Conversation Intelligence vs. Call Recording, AI Call Monitoring vs. Manual QA, Speech-to-Text, and Western-only tools.",
    priority: "0.9",
    changefreq: "monthly",
  },
  {
    path: "/security",
    title: "Enterprise Security, Privacy & DPDP Trust Center | VhoisAI",
    description:
      "Explore VhoisAI's enterprise security controls: encryption in transit and at rest, zero public AI training guarantee, single-tenant isolation, RBAC, and India data residency.",
    priority: "0.85",
    changefreq: "monthly",
  },
  {
    path: "/privacy",
    title: "Privacy Policy | VhoisAI",
    description: "Privacy Policy for VhoisAI enterprise conversation intelligence services.",
    priority: "0.5",
    changefreq: "yearly",
  },
  {
    path: "/terms",
    title: "Terms of Service | VhoisAI",
    description: "Terms of Service for VhoisAI enterprise conversation intelligence services.",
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
