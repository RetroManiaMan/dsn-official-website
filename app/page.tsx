import Hero from "@/components/Hero";
import { FeaturesSection, InstallSection, PrivacySection } from "@/components/Sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturesSection />
      <InstallSection />
      <PrivacySection />
    </>
  );
}
