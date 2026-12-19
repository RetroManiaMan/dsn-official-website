/**
 * Central website configuration.
 *
 * The GitHub URLs and the version/edition strings below were verified by the
 * product owner and are carried over verbatim from the HTML prototype
 * (prototype.html). Do not change them without confirming with the owner.
 * Note: the verified repository URL ends in "V0.2.1" while the verified
 * version string is "0.2.2". Both are intentionally preserved as-is.
 */

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "DSN",
  fullName: "Dynamic Synthetic Notchland",
  title: "DSN: Dynamic Synthetic Notchland",
  description:
    "A compact, dark notch for your browser. Media, search, commands and Focus Mode, all in one doorway.",
  tagline: "The notch is the doorway. Notchland is the environment.",
  version: "0.2.2",
  edition: "Personal",
  url: resolveSiteUrl(),
  links: {
    repo: "https://github.com/RetroManiaMan/DynamicSyntheticNotchland-V0.2.1",
    creator: "https://github.com/RetroManiaMan",
    glanceAuthor: "https://akshars07.github.io/",
    claude: "https://claude.ai",
    chatgpt: "https://chatgpt.com",
  },
  credits: {
    creator: "RetroManiaMan",
    glanceAuthor: "Akshar Srijan",
  },
  nav: [
    { label: "Features", href: "/features" },
    { label: "Download", href: "/download" },
    { label: "Docs", href: "/docs" },
    { label: "Changelog", href: "/changelog" },
    { label: "About", href: "/about" },
  ],
  routes: ["/", "/features", "/download", "/docs", "/changelog", "/about"],
} as const;

export type SiteConfig = typeof siteConfig;
