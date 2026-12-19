import { siteConfig } from "@/config/site";
import NotchDemo from "./notch/NotchDemo";

export default function Hero() {
  return (
    <header className="hero">
      <h1>
        Your browser has a <em>doorway.</em>
      </h1>
      <p className="sub">
        DSN is a small, dark notch that lives on every page. Search, commands, your music and Focus Mode are one
        hover away.
      </p>
      <div className="cta">
        <a className="btn pri" href={siteConfig.links.repo}>
          Get DSN
        </a>
        <a className="btn" href="#features">
          See what it does
        </a>
      </div>
      <NotchDemo />
    </header>
  );
}
