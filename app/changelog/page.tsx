import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { releases } from "@/config/content";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/changelog", "Changelog", "Release history for DSN.");

export default function ChangelogPage() {
  return (
    <>
      <PageHeader title="Changelog" lede="Release history for DSN." />
      <section>
        <Reveal className="grid gap-4">
          {releases.map((release) => (
            <article key={release.version} className="card">
              <div className="cardTop">
                <h2 className="!m-0 text-[clamp(24px,3.6vw,30px)]">v{release.version}</h2>
                {release.label ? <span className="tag">{release.label}</span> : null}
              </div>
              {release.date ? <p className="mb-3">{release.date}</p> : null}
              {release.notes.length > 0 ? (
                <ul className="bullets !mt-0">
                  {release.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              ) : (
                <p>
                  Release notes for this version haven’t been added to the site yet. The source is on{" "}
                  <a className="text-ink" href={siteConfig.links.repo}>
                    GitHub
                  </a>
                  .
                </p>
              )}
            </article>
          ))}
        </Reveal>
      </section>
    </>
  );
}
