import { PrivacySection } from "@/components/Sections";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/about",
  "About",
  "About DSN (Dynamic Synthetic Notchland): who made it, what inspired it and where the source lives.",
);

export default function AboutPage() {
  const { links, credits } = siteConfig;

  const rows: { label: string; value: React.ReactNode }[] = [
    { label: "Version", value: `v${siteConfig.version} · ${siteConfig.edition}` },
    { label: "Browsers", value: "Chrome, Edge, Brave and other Chromium browsers" },
    {
      label: "Created by",
      value: (
        <>
          <a href={links.creator}>{credits.creator}</a> with <a href={links.claude}>Claude</a> and{" "}
          <a href={links.chatgpt}>ChatGPT</a>
        </>
      ),
    },
    {
      label: "Inspired by",
      value: (
        <>
          <a href={links.glanceAuthor}>{credits.glanceAuthor}</a>’s Glance
        </>
      ),
    },
    {
      label: "Source",
      value: <a href={links.repo}>DSN on GitHub</a>,
    },
  ];

  return (
    <>
      <PageHeader
        title="About DSN"
        lede="DSN is a small, dark notch that lives on every page. Search, commands, your music and Focus Mode are one hover away."
      />

      <section>
        <Reveal>
          <p className="max-w-[56ch] text-[clamp(20px,3vw,26px)] font-semibold leading-snug tracking-tight">
            {siteConfig.tagline}
          </p>
        </Reveal>
      </section>

      <section>
        <Reveal>
          <h2 className="mb-6 text-[clamp(26px,4vw,34px)]">Project information</h2>
          <dl className="divide-y divide-line overflow-hidden rounded-[20px] border border-line bg-surf">
            {rows.map((row) => (
              <div key={row.label} className="grid gap-1 px-6 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
                <dt className="text-mute">{row.label}</dt>
                <dd className="m-0 font-medium">{row.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <PrivacySection />
    </>
  );
}
