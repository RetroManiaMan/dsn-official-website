import { siteConfig } from "@/config/site";
import FooterNav from "./FooterNav";
import styles from "./Footer.module.css";

export default function Footer() {
  const { links, credits } = siteConfig;

  return (
    <footer className={styles.footer}>
      <div>
        <b className={styles.brand}>
          DSN v{siteConfig.version} · {siteConfig.edition}
        </b>
        <br />
        {siteConfig.tagline}
        <FooterNav />
      </div>
      <div>
        Inspired by <a href={links.glanceAuthor}>{credits.glanceAuthor}</a>’s Glance.
        <br />
        DSN, created by <a href={links.creator}>{credits.creator}</a> with <a href={links.claude}>Claude</a> and{" "}
        <a href={links.chatgpt}>ChatGPT</a>.
        <br />
        <a href={links.repo}>Source on GitHub</a>
      </div>
    </footer>
  );
}
