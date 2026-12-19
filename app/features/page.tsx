import { ArrowRight } from "lucide-react";
import Link from "next/link";
import FeatureCards from "@/components/FeatureCards";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/features",
  "Features",
  "Media colors, real player controls, control from any tab, search and commands, Focus Mode and flexible placement in DSN.",
);

export default function FeaturesPage() {
  return (
    <>
      <PageHeader
        title="One small notch. A lot inside."
        lede="Everything stays out of your way until you reach for it."
      />
      <section>
        <Reveal>
          <FeatureCards detailed />
        </Reveal>
      </section>
      <section>
        <div className="cta justify-start">
          <a className="btn pri" href={siteConfig.links.repo}>
            Get DSN
          </a>
          <Link className="btn" href="/download">
            How to install <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
