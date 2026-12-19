import type { ReactNode } from "react";
import Reveal from "./Reveal";

/** Title block for the inner pages. */
export default function PageHeader({ title, lede }: { title: string; lede?: ReactNode }) {
  return (
    <header className="pagehead">
      <Reveal>
        <h1 className="pageTitle">{title}</h1>
        {lede ? <p className="lede">{lede}</p> : null}
      </Reveal>
    </header>
  );
}
