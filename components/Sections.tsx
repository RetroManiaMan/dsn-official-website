import { installIntro, privacyIntro } from "@/config/content";
import FeatureCards from "./FeatureCards";
import InstallSteps from "./InstallSteps";
import PrivacyPoints from "./PrivacyPoints";

export function FeaturesSection() {
  return (
    <section id="features">
      <h2>One small notch. A lot inside.</h2>
      <p className="lede">Everything stays out of your way until you reach for it.</p>
      <FeatureCards />
    </section>
  );
}

export function InstallSection() {
  return (
    <section id="install">
      <h2>{installIntro.heading}</h2>
      <p className="lede">{installIntro.lede}</p>
      <InstallSteps />
    </section>
  );
}

export function PrivacySection({ id }: { id?: string }) {
  return (
    <section id={id}>
      <h2>{privacyIntro.heading}</h2>
      <p className="lede">{privacyIntro.lede}</p>
      <PrivacyPoints />
    </section>
  );
}
