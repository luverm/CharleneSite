import Image from "next/image";
import type { Metadata } from "next";
import { listPortfolioImages } from "@/lib/portfolio";
import { getResolvedContent } from "@/lib/db/site-content";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Een selectie uit recent werk.",
};

export default async function PortfolioPage() {
  const [images, content] = await Promise.all([
    listPortfolioImages(),
    getResolvedContent(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
      <header className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">Werk</p>
        <h1 className="mt-6 text-6xl sm:text-7xl">
          Portfolio
        </h1>
        <p className="mt-6 whitespace-pre-line text-lg leading-relaxed text-muted-foreground">
          {content["portfolio.intro"]}
        </p>
      </header>

      {images.length === 0 ? (
        <div className="mt-12 rounded-sm border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
          <p>Nog geen portfolio-afbeeldingen.</p>
          <p className="mt-2">
            Voeg foto&apos;s toe aan{" "}
            <code className="rounded bg-muted px-1.5 py-0.5">
              public/images/portfolio/
            </code>
            .
          </p>
        </div>
      ) : (
        <div className="mt-16 grid grid-cols-2 gap-x-4 gap-y-8 pb-10 sm:grid-cols-3 md:gap-x-6 md:gap-y-12 lg:grid-cols-4">
          {images.map((img, i) => (
            <div
              key={img.src}
              className={
                "arch relative aspect-[3/4.4] overflow-hidden bg-muted " +
                // Every other column sits a little lower, like a row of
                // mirrors seen at an angle.
                (i % 2 === 1 ? "translate-y-10" : "")
              }
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover transition-transform duration-[1.2s] ease-out hover:scale-[1.04]"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
