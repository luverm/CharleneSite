import { ChevronDown } from "lucide-react";
import { faq } from "@/content/faq";
import { business } from "@/content/business";
import { JsonLd } from "@/components/seo/json-ld";
import { OpenChatButton } from "@/components/public/open-chat-button";

export function FaqSection({
  content = {},
}: {
  content?: Record<string, string>;
}) {
  const items = faq.items.map((it, i) => ({
    q: content[`faq.${i}.q`] ?? it.q,
    a: content[`faq.${i}.a`] ?? it.a,
  }));

  return (
    <section>
      <div className="mx-auto max-w-3xl px-5 py-24 md:py-32">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((it) => ({
              "@type": "Question",
              name: it.q,
              acceptedAnswer: { "@type": "Answer", text: it.a },
            })),
          }}
        />

        <div className="text-center">
          <p className="eyebrow">Vragen</p>
          <h2 className="mt-5 text-5xl sm:text-6xl">Veelgestelde vragen</h2>
          <p className="mx-auto mt-5 max-w-md text-muted-foreground">{faq.intro}</p>
        </div>

        <div className="mt-14 divide-y divide-foreground/15 border-y border-foreground/15">
          {items.map((it, i) => (
            <details key={i} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-xl transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                <span>{it.q}</span>
                <ChevronDown
                  strokeWidth={1.25}
                  className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-500 group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {it.a}
              </p>
            </details>
          ))}
        </div>

        <p className="mt-12 text-sm text-muted-foreground">
          Andere vraag?{" "}
          <OpenChatButton className="font-medium text-foreground underline underline-offset-4 hover:text-foreground/70">
            Stuur {business.ownerName} een bericht via de chat
          </OpenChatButton>
          .
        </p>
      </div>
    </section>
  );
}
