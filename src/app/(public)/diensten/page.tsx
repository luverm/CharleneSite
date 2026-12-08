import type { Metadata } from "next";
import { listActiveServices } from "@/lib/db/services";
import type { Service } from "@/lib/services-format";
import { ServiceList } from "@/components/public/service-card";
import { SERVICE_CATEGORIES, categoryForSlug } from "@/content/services";
import {
  listServiceCategories,
  getServiceCategoryMap,
} from "@/lib/db/service-categories";
import { getResolvedContent } from "@/lib/db/site-content";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Diensten",
  description: "Overzicht van alle diensten: knippen, kleuren, feestkapsels en bruid.",
};

type Group = { key: string; label: string; items: Service[] };

export default async function DienstenPage() {
  const [services, content, categories, categoryMap] = await Promise.all([
    listActiveServices(),
    getResolvedContent(),
    listServiceCategories(),
    getServiceCategoryMap(),
  ]);

  let groups: Group[];
  if (categories.length > 0) {
    // Use the admin-defined categories from the dashboard.
    const known = new Set(categories.map((c) => c.id));
    groups = [
      ...categories.map((c) => ({
        key: c.id,
        label: c.label,
        items: services.filter((s) => categoryMap[s.id] === c.id),
      })),
      {
        key: "overig",
        label: "Overig",
        items: services.filter((s) => !known.has(categoryMap[s.id] ?? "")),
      },
    ].filter((g) => g.items.length > 0);
  } else {
    // Fallback: derive categories from the service slug.
    const buckets = new Map<string, Service[]>();
    for (const s of services) {
      const key = categoryForSlug(s.slug)?.key ?? "overig";
      const list = buckets.get(key);
      if (list) list.push(s);
      else buckets.set(key, [s]);
    }
    groups = [
      ...SERVICE_CATEGORIES.map((c) => ({
        key: c.key,
        label: c.label,
        items: buckets.get(c.key) ?? [],
      })),
      { key: "overig", label: "Overig", items: buckets.get("overig") ?? [] },
    ].filter((g) => g.items.length > 0);
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-16 md:px-10 md:py-24">
      <header className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">Aanbod</p>
        <h1 className="mt-6 text-6xl sm:text-7xl">
          Diensten
        </h1>
        <p className="mt-6 whitespace-pre-line text-lg leading-relaxed text-muted-foreground">
          {content["diensten.intro"]}
        </p>
      </header>

      {groups.map((g) => {
        return (
          <section key={g.key} className="mt-20">
            <h2 className="mb-6 text-center font-serif text-4xl italic">
              {g.label}
            </h2>
            <ServiceList services={g.items} />
          </section>
        );
      })}
    </div>
  );
}
