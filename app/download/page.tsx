import { Download } from "lucide-react";
import { InstallSection } from "@/components/Sections";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/download",
  "Download",
  "Get DSN and install it in Chrome, Edge, Brave or another Chromium browser.",
);

export default function DownloadPage() {
  return (
    <>
      <PageHeader title="Download DSN" lede="Get DSN from GitHub, then load it in your browser." />
      <section>
        <Reveal>
          <div className="card flex flex-wrap items-center justify-between gap-6">
            <div>
              <h3>
                DSN v{siteConfig.version} · {siteConfig.edition}
              </h3>
              <p>Get DSN takes you to the project on GitHub.</p>
            </div>
            <a className="btn pri" href={siteConfig.links.repo}>
              <Download size={18} aria-hidden="true" />
              Get DSN
            </a>
          </div>
        </Reveal>
      </section>
      <InstallSection />
    </>
  );
}
