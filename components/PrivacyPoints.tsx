import { privacyPoints } from "@/config/content";

export default function PrivacyPoints() {
  return (
    <div className="priv">
      {privacyPoints.map((point) => (
        <span key={point}>{point}</span>
      ))}
    </div>
  );
}
