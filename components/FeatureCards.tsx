import { Check } from "lucide-react";
import { features, type Feature } from "@/config/content";

function FeatureCard({ feature, detailed }: { feature: Feature; detailed: boolean }) {
  const Icon = feature.icon;

  if (!detailed) {
    return (
      <div className="card">
        <span className="tag">{feature.tag}</span>
        <h3>{feature.title}</h3>
        <p>{feature.body}</p>
      </div>
    );
  }

  return (
    <article className="card">
      <div className="cardTop">
        <span className="tag">{feature.tag}</span>
        <Icon size={22} aria-hidden="true" />
      </div>
      <h3>{feature.title}</h3>
      {/* The bullets restate the card copy point by point, so the paragraph is not repeated here. */}
      <ul className="bullets">
        {feature.details.map((detail) => (
          <li key={detail}>
            <Check size={16} aria-hidden="true" />
            <span>{detail}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

/** Homepage uses the compact cards from the prototype; /features passes `detailed`. */
export default function FeatureCards({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="cards">
      {features.map((feature) => (
        <FeatureCard key={feature.tag} feature={feature} detailed={detailed} />
      ))}
    </div>
  );
}
