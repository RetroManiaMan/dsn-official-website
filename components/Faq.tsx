import { ChevronDown } from "lucide-react";
import { faqs } from "@/config/content";

/** Native <details> elements: keyboard accessible and no JavaScript needed. */
export default function Faq() {
  return (
    <div className="grid gap-3">
      {faqs.map((item) => (
        <details
          key={item.q}
          className="group rounded-[20px] border border-line bg-surf px-6 py-5 open:border-lime/35"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
            {item.q}
            <ChevronDown
              size={20}
              aria-hidden="true"
              className="shrink-0 text-mute transition-transform group-open:rotate-180"
            />
          </summary>
          <p className="mt-3 text-[15.5px] text-mute">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
