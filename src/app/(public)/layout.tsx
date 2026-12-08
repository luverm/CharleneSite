import Link from "next/link";
import { getBusiness } from "@/lib/db/business-settings";
import { getResolvedContent } from "@/lib/db/site-content";
import { listOpeningHours } from "@/lib/db/admin-schedule";
import { getDefaultStaffId } from "@/lib/db/staff";
import { SiteMenu } from "@/components/public/site-menu";
import { ChatWidget } from "@/components/public/chat-widget";
import { DrawOnView } from "@/components/art/draw-on-view";
import { HairDivider, LipsMark } from "@/components/art/line-art";

// Weekday order Monday-first; DB weekday: 0 = zondag … 6 = zaterdag.
const OPENING_DAYS: Array<{ weekday: number; label: string }> = [
  { weekday: 1, label: "Maandag" },
  { weekday: 2, label: "Dinsdag" },
  { weekday: 3, label: "Woensdag" },
  { weekday: 4, label: "Donderdag" },
  { weekday: 5, label: "Vrijdag" },
  { weekday: 6, label: "Zaterdag" },
  { weekday: 0, label: "Zondag" },
];

const isFilled = (v: string) => v.length > 0 && !v.startsWith("{{");

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [business, content] = await Promise.all([
    getBusiness(),
    getResolvedContent(),
  ]);

  // Opening hours from settings, grouped per weekday.
  const openingByDay = new Map<number, string[]>();
  try {
    const rows = await listOpeningHours(await getDefaultStaffId());
    for (const r of rows) {
      const range = `${r.start_time.slice(0, 5)} – ${r.end_time.slice(0, 5)}`;
      const arr = openingByDay.get(r.weekday);
      if (arr) arr.push(range);
      else openingByDay.set(r.weekday, [range]);
    }
  } catch {
    /* opening hours not configured — column is hidden */
  }
  const hasOpeningHours = openingByDay.size > 0;

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md">
        <nav className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-5 md:px-10">
          <div className="justify-self-start">
            <SiteMenu name={business.name} />
          </div>

          <Link
            href="/"
            aria-label={`${business.name} — home`}
            className="font-serif text-[1.75rem] italic leading-none tracking-tight md:text-[2rem]"
          >
            {business.name}
          </Link>

          <Link
            href="/boeken"
            className="group inline-flex items-center gap-2.5 justify-self-end py-2 text-[0.6875rem] uppercase tracking-[0.32em]"
          >
            <span
              aria-hidden
              className="h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-500 group-hover:scale-150"
            />
            <span className="ink-link pb-0.5">
              Boek<span className="hidden sm:inline"> afspraak</span>
            </span>
          </Link>
        </nav>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-32 bg-secondary/60">
        <DrawOnView className="text-foreground">
          <HairDivider className="block h-14 w-full -translate-y-7" />
        </DrawOnView>
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-6 md:px-10">
          <div className="flex flex-wrap gap-x-20 gap-y-12 [&>*:first-child]:mr-auto">
            <div>
              <p className="flex items-center gap-3 font-serif text-5xl italic leading-none">
                {business.name}
                <LipsMark className="h-4 w-8 translate-y-1" />
              </p>
              <p className="mt-5 max-w-xs whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                {content["site.tagline"]}
              </p>
            </div>

            {(isFilled(business.email) || isFilled(business.phone)) && (
              <div>
                <p className="eyebrow">
                  Contact
                </p>
                <ul className="mt-4 space-y-1.5 text-sm text-foreground/80">
                  {isFilled(business.email) && (
                    <li>
                      <a
                        href={`mailto:${business.email}`}
                        className="ink-link transition hover:text-foreground"
                      >
                        {business.email}
                      </a>
                    </li>
                  )}
                  {isFilled(business.phone) && <li>{business.phone}</li>}
                </ul>
              </div>
            )}

            {isFilled(business.address.street) && (
              <div>
                <p className="eyebrow">Adres</p>
                <ul className="mt-4 space-y-1.5 text-sm text-foreground/80">
                  <li>{business.address.street}</li>
                  <li>
                    {business.address.postcode} {business.address.city}
                  </li>
                </ul>
              </div>
            )}

            {hasOpeningHours && (
              <div>
                <p className="eyebrow">
                  Openingstijden
                </p>
                <ul className="mt-4 space-y-1.5 text-sm text-foreground/80">
                  {OPENING_DAYS.map((d) => {
                    const ranges = openingByDay.get(d.weekday) ?? [];
                    return (
                      <li key={d.weekday} className="flex justify-between gap-6 whitespace-nowrap">
                        <span>{d.label}</span>
                        <span className="tabular-nums">
                          {ranges.length > 0 ? ranges.join(", ") : "Gesloten"}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {(isFilled(business.socials.instagram) ||
              isFilled(business.socials.tiktok)) && (
            <div>
              <p className="eyebrow">
                Volg
              </p>
              <ul className="mt-4 space-y-1.5 text-sm text-foreground/80">
                {isFilled(business.socials.instagram) && (
                  <li>
                    <a
                      href={business.socials.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="ink-link transition hover:text-foreground"
                    >
                      Instagram · @{business.socials.instagram}
                    </a>
                  </li>
                )}
                {isFilled(business.socials.tiktok) && (
                  <li>TikTok: {business.socials.tiktok}</li>
                )}
              </ul>
            </div>
            )}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row">
            <p>
              {[
                isFilled(business.kvk) && `KvK ${business.kvk}`,
                isFilled(business.btw) && `BTW ${business.btw}`,
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
            <p>© {new Date().getFullYear()} {business.name}</p>
          </div>
        </div>
      </footer>
      <ChatWidget />
    </div>
  );
}
