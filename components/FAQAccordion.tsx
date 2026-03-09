import type { FAQItem } from "@/content/types";

type FAQAccordionProps = {
  items: FAQItem[];
};

export function FAQAccordion({ items }: FAQAccordionProps) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details
          key={item.question}
          className="rounded-lg border border-slate-200 bg-white p-4"
        >
          <summary className="cursor-pointer list-none text-base font-semibold text-slate-900">
            {item.question}
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
