import Link from "next/link";
import Faq from "@/components/Faq";
import InstallSteps from "@/components/InstallSteps";
import PageHeader from "@/components/PageHeader";
import PrivacyPoints from "@/components/PrivacyPoints";
import Reveal from "@/components/Reveal";
import { commands, installIntro, privacyIntro } from "@/config/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/docs",
  "Docs",
  "Getting started, commands, privacy and frequently asked questions for DSN.",
);

const h2 = "mb-3 text-[clamp(26px,4vw,34px)]";

export default function DocsPage() {
  return (
    <>
      <PageHeader title="Documentation" lede="What DSN does and how to get started, in one place." />

      <section id="getting-started">
        <Reveal>
          <h2 className={h2}>Getting started</h2>
          <p className="lede">
            {installIntro.lede} See the{" "}
            <Link href="/download" className="text-ink">
              download page
            </Link>{" "}
            for the link to get DSN.
          </p>
          <InstallSteps />
        </Reveal>
      </section>

      <section id="commands">
        <Reveal>
          <h2 className={h2}>Notchland commands</h2>
          <p className="lede mb-6">
            Notchland lets you search the web, run commands and open apps without leaving the page. Commands
            mentioned on this site:
          </p>
          <div className="flex flex-wrap gap-3">
            {commands.map((command) => (
              <code key={command} className="code">
                {command}
              </code>
            ))}
          </div>
          <p className="note">A full command reference hasn’t been published on this site yet.</p>
        </Reveal>
      </section>

      <section id="privacy">
        <Reveal>
          <h2 className={h2}>Privacy</h2>
          <p className="lede mb-6">{privacyIntro.lede}</p>
          <PrivacyPoints />
        </Reveal>
      </section>

      <section id="faq">
        <Reveal>
          <h2 className={h2}>FAQ</h2>
          <Faq />
        </Reveal>
      </section>
    </>
  );
}
