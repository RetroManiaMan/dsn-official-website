import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" lede="That page doesn’t exist. Head back to the homepage." />
      <section>
        <div className="cta justify-start">
          <Link className="btn pri" href="/">
            Back to home
          </Link>
        </div>
      </section>
    </>
  );
}
