const genericSocialRoots = new Set(["github.com", "instagram.com", "linkedin.com"]);

export function isRealSocialUrl(href: string): boolean {
  if (!href || href !== href.trim()) return false;

  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return false;
  }

  if (url.protocol !== "https:") return false;

  const hostname = url.hostname.toLowerCase().replace(/^www\./, "");
  if (hostname === "example.com" || hostname.endsWith(".example.com")) {
    return false;
  }

  return !(genericSocialRoots.has(hostname) && url.pathname === "/");
}
