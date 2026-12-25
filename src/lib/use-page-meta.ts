import { useEffect } from "react";
import type { RouteMeta } from "./routes";

const setMeta = (attr: "name" | "property", key: string, content: string) => {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
};

/** Keeps the tab title, description and share-card tags in step with the page. Pass null to leave them alone. */
export function usePageMeta(meta: RouteMeta | null) {
  const title = meta?.title;
  const description = meta?.description;
  useEffect(() => {
    if (!title || !description) return;
    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", window.location.href);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    // The built page carries one canonical, for the home page; point it at this one instead.
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = window.location.origin + window.location.pathname;
  }, [title, description]);
}
