import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { canonicalFor, OG_IMAGE_URL } from "../lib/seoConfig";

export interface PageMetaOptions {
  canonicalPath?: string;
  ogType?: "website" | "article";
  image?: string;
  noindex?: boolean;
  exactTitle?: boolean;
}

function setMetaTag(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function usePageMeta(title: string, description: string, options?: PageMetaOptions) {
  const { pathname } = useLocation();
  const canonicalUrl = canonicalFor(options?.canonicalPath ?? pathname);
  const ogType = options?.ogType ?? "website";
  const image = options?.image ?? OG_IMAGE_URL;
  const fullTitle =
    options?.exactTitle
      ? title
      : title === "Home"
        ? "VhoisAI | Enterprise Conversation Intelligence Platform"
        : `${title} | VhoisAI`;

  useEffect(() => {
    document.title = fullTitle;
    setMetaTag("name", "description", description);
    setMetaTag("property", "og:type", ogType);
    setMetaTag("property", "og:url", canonicalUrl);
    setMetaTag("property", "og:title", fullTitle);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:image", image);
    setMetaTag("name", "twitter:title", fullTitle);
    setMetaTag("name", "twitter:description", description);
    setMetaTag("name", "twitter:image", image);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    if (options?.noindex) {
      setMetaTag("name", "robots", "noindex, nofollow, noarchive");
    } else {
      const existingRobots = document.querySelector('meta[name="robots"]');
      if (existingRobots) existingRobots.remove();
    }
  }, [fullTitle, description, canonicalUrl, ogType, image, options?.noindex]);
}
