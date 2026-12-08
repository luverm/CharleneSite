import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { listActiveServices } from "@/lib/db/services";
import {
  listPortfolioImages,
  ABOUT_IMAGE_KEY,
  ABOUT_IMAGE_FALLBACK,
} from "@/lib/portfolio";
import { listVisibleReviews } from "@/lib/db/reviews";
import { ServiceList } from "@/components/public/service-card";
import { FaqSection } from "@/components/public/faq-section";
import { PublicReviewForm } from "@/components/public/public-review-form";
import { JsonLd } from "@/components/seo/json-ld";
import { DrawOnView } from "@/components/art/draw-on-view";
import { HairDivider, NeckArt, ProfileArt } from "@/components/art/line-art";
import {
  getResolvedContent,
  getSiteValue,
  getSiteStringArray,
} from "@/lib/db/site-content";
import { business } from "@/content/business";
import { landing } from "@/content/landing";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: business.name,
  description: business.tagline,
};

export default async function HomePage() {
  const [services, portfolio, dbReviews, content, aboutImageName, featuredIds] =
    await Promise.all([
      listActiveServices(),
      listPortfolioImages(),
      listVisibleReviews(),
      getResolvedContent(),
      getSiteValue(ABOUT_IMAGE_KEY),
      getSiteStringArray("home.featured_services"),
    ]);
  const aboutImage =
    portfolio.find((p) => p.name && p.name === aboutImageName)?.src ??
    ABOUT_IMAGE_FALLBACK;
  const regular = services.filter((s) => s.kind === "regular").slice(0, 4);
  // Admin-picked services (Instellingen → Diensten) take priority;
  // fall back to a sensible auto-selection when nothing is chosen.
  const featuredSet = new Set(featuredIds);
  const selected = services.filter((s) => featuredSet.has(s.id));
  const previewServices = selected.length > 0 ? selected : regular;
  const portfolioStrip = portfolio.slice(0, 4);
  const reviews =
    dbReviews.length > 0
      ? dbReviews.map((r) => ({ quote: r.quote, author: r.author }))
      : landing.reviews;

  const filled = (v: string) => (v && !v.startsWith("{{") ? v : undefined);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HairSalon",
          name: business.name,
          description: business.tagline,
          url: process.env.NEXT_PUBLIC_SITE_URL,
          telephone: filled(business.phone),
          email: filled(business.email),
          address: {
            "@type": "PostalAddress",
            streetAddress: filled(business.address.street),
            postalCode: filled(business.address.postcode),
            addressLocality: filled(business.address.city),
            addressCountry: "NL",
          },
        }}
      />

      {/* Hero — headline beside an arched "mirror" holding the drawing */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 md:grid-cols-[1.15fr_1fr] md:gap-20 md:px-10 md:pb-28 md:pt-16">
        <div>
          <p className="eyebrow">{content["home.hero.eyebrow"]}</p>
          <h1 className="mt-7 max-w-xl text-balance text-[3.25rem] sm:text-7xl lg:text-[5.75rem]">
            {content["home.hero.title"]}
          </h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
            {content["home.hero.subtitle"]}
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-5">
            <Link
              href={landing.hero.primaryCta.href}
              className="inline-flex items-center justify-center rounded-full bg-accent px-9 py-4 text-[0.6875rem] uppercase tracking-[0.28em] text-accent-foreground transition hover:bg-foreground"
            >
              {content["home.hero.cta1"]}
            </Link>
            <Link
              href={landing.hero.secondaryCta.href}
              className="ink-link pb-1 text-[0.6875rem] uppercase tracking-[0.28em]"
            >
              {content["home.hero.cta2"]}
            </Link>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[17rem] sm:max-w-[22rem] md:max-w-[26rem]">
          <div className="arch paper relative aspect-[4/5.4] overflow-hidden bg-blush/60">
            <div aria-hidden className="arch absolute inset-3 border border-foreground/10" />
            <DrawOnView immediate className="absolute inset-x-6 bottom-0 top-14">
              <ProfileArt
                className="h-full w-full"
                title={`Lijntekening: vrouw met lang haar en rode lippen`}
              />
            </DrawOnView>
          </div>
        </div>
      </section>

      {/* Services — like the printed price list on the salon wall */}
      <section className="mx-auto max-w-5xl px-5 py-20 md:px-10 md:py-28">
        <div className="text-center">
          <p className="eyebrow">Diensten</p>
          <h2 className="mt-5 text-5xl sm:text-6xl">
            {content["home.services.title"]}
          </h2>
        </div>
        <div className="mt-16">
          <ServiceList services={previewServices} />
        </div>
        <p className="mt-12 text-center">
          <Link
            href="/diensten"
            className="ink-link pb-1 text-[0.6875rem] uppercase tracking-[0.28em]"
          >
            Alle diensten &amp; prijzen
          </Link>
        </p>
      </section>

      <DrawOnView className="mx-auto max-w-7xl px-5 md:px-10">
        <HairDivider className="block h-16 w-full" />
      </DrawOnView>

      {/* Portfolio — a row of arched mirrors, the middle ones set lower */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Werk</p>
            <h2 className="mt-5 text-5xl sm:text-6xl">
              {content["home.portfolio.title"]}
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="ink-link pb-1 text-[0.6875rem] uppercase tracking-[0.28em]"
          >
            Bekijk alles
          </Link>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {(portfolioStrip.length > 0
            ? portfolioStrip
            : Array.from({ length: 4 }, () => null)
          ).map((img, i) => (
            <Link
              key={img?.src ?? i}
              href="/portfolio"
              className={
                "arch group relative block aspect-[3/4.4] overflow-hidden bg-muted " +
                (i % 2 === 1 ? "md:translate-y-12" : "")
              }
            >
              {img && (
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                />
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-32">
        <div className="grid items-center gap-16 md:grid-cols-[1fr_1.1fr] md:gap-24">
          <div className="relative mx-auto w-full max-w-sm">
            <div className="arch relative aspect-[3/4.2] overflow-hidden bg-muted">
              <Image
                src={aboutImage}
                alt={business.name}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <DrawOnView className="absolute -bottom-10 -right-6 w-36 rounded-sm bg-card p-3 shadow-[0_20px_50px_-25px_rgb(42_35_32/0.4)] md:-right-16 md:w-44">
              <NeckArt className="h-auto w-full" />
            </DrawOnView>
          </div>
          <div>
            <p className="eyebrow">Over</p>
            <h2 className="mt-5 text-5xl sm:text-6xl">
              {content["home.about.title"]}
            </h2>
            <p className="mt-8 max-w-lg whitespace-pre-line text-lg leading-relaxed text-muted-foreground">
              {content["home.about.body"]}
            </p>
          </div>
        </div>
      </section>

      {/* Reviews or Instagram CTA */}
      <section className="bg-secondary/60">
        <div className="mx-auto max-w-5xl px-5 py-24 md:px-10 md:py-32">
          {reviews.length > 0 ? (
            <>
              <div className="text-center">
                <p className="eyebrow">Reviews</p>
                <h2 className="mt-5 text-5xl sm:text-6xl">
                  {content["home.reviews.title"]}
                </h2>
              </div>
              <div className="mt-16 grid gap-x-16 gap-y-14 md:grid-cols-2">
                {reviews.map((r, i) => (
                  <figure key={i} className="relative pl-10">
                    <span
                      aria-hidden
                      className="absolute left-0 top-[-0.6rem] font-serif text-6xl leading-none text-accent"
                    >
                      &ldquo;
                    </span>
                    <blockquote className="font-serif text-2xl italic leading-snug">
                      {r.quote}
                    </blockquote>
                    <figcaption className="eyebrow mt-5">{r.author}</figcaption>
                  </figure>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center">
              <p className="eyebrow">Instagram</p>
              <h2 className="mt-5 text-5xl sm:text-6xl">
                Volg het werk op Instagram
              </h2>
              <p className="mx-auto mt-6 max-w-md text-muted-foreground">
                Nieuwe looks en een kijkje achter de schermen op{" "}
                <span className="text-foreground">
                  @{business.socials.instagram}
                </span>
                .
              </p>
              <a
                href={business.socials.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-10 inline-flex items-center justify-center rounded-full bg-accent px-9 py-4 text-[0.6875rem] uppercase tracking-[0.28em] text-accent-foreground transition hover:bg-foreground"
              >
                Volg op Instagram
              </a>
            </div>
          )}

          <div className="mx-auto mt-20 max-w-xl border-t border-foreground/15 pt-10 text-center">
            <p className="text-sm text-muted-foreground">
              Geweest? Deel je ervaring — na een korte controle verschijnt je
              review hier.
            </p>
            <div className="mt-4">
              <PublicReviewForm />
            </div>
          </div>
        </div>
      </section>

      <FaqSection content={content} />
    </>
  );
}
