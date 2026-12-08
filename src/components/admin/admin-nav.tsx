"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus } from "lucide-react";
import { PopMenu } from "@/components/pop-menu";
import { LipsMark } from "@/components/art/line-art";
import { SignOutButton } from "@/components/admin/sign-out-button";

type Item = { href: string; label: string; badgeKey?: "unread" };

const NAV_ITEMS: Item[] = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/agenda", label: "Agenda" },
  { href: "/boekingen", label: "Boekingen" },
  { href: "/notificaties", label: "Notificaties", badgeKey: "unread" },
  { href: "/klanten", label: "Klanten" },
  { href: "/berichten", label: "Berichten" },
  { href: "/instellingen", label: "Instellingen" },
];

// Always visible in the top bar, so the daily work never needs the menu.
const SHORTCUTS = [
  { href: "/agenda", label: "Agenda" },
  { href: "/boekingen", label: "Boekingen" },
];

/**
 * Admin navigation: a slim top bar with the daily shortcuts, and every
 * section in the same arched pop-up menu as the public site.
 */
export function AdminNav({
  email,
  unreadCount = 0,
}: {
  email: string | null;
  unreadCount?: number;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md print:hidden">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-5 px-4 md:gap-8 md:px-8">
        <PopMenu open={open} onOpenChange={setOpen} title="Beheer">
          <LipsMark className="mx-auto mt-4 h-5 w-10" />
          <nav className="mt-8 flex flex-col items-center gap-3.5">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              const badge =
                item.badgeKey === "unread" && unreadCount > 0 ? unreadCount : 0;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className="relative font-serif text-[1.75rem] leading-tight transition-colors hover:text-accent"
                >
                  <span className={active ? "italic" : undefined}>{item.label}</span>
                  {badge > 0 && (
                    <span
                      aria-label={`${badge} ongelezen`}
                      className="absolute -right-6 top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 font-sans text-[10px] text-accent-foreground"
                    >
                      {badge > 99 ? "99+" : badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
          {email && (
            <p className="mt-8 truncate text-xs text-muted-foreground" title={email}>
              {email}
            </p>
          )}
          <div className="mt-2 flex justify-center">
            <SignOutButton />
          </div>
        </PopMenu>

        <Link
          href="/dashboard"
          className="font-serif text-xl italic leading-none md:text-2xl"
        >
          Charlène
          <span className="eyebrow ml-2 align-middle not-italic">beheer</span>
        </Link>

        <nav className="ml-auto flex items-center gap-4 md:gap-7">
          {SHORTCUTS.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              aria-current={isActive(s.href) ? "page" : undefined}
              className={
                "hidden pb-0.5 text-[0.6875rem] uppercase tracking-[0.24em] sm:inline " +
                (isActive(s.href)
                  ? "border-b border-foreground"
                  : "ink-link text-muted-foreground hover:text-foreground")
              }
            >
              {s.label}
            </Link>
          ))}
          {unreadCount > 0 && (
            <Link
              href="/notificaties"
              aria-label={`${unreadCount} ongelezen notificaties`}
              className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-accent px-1.5 text-[11px] text-accent-foreground"
            >
              {unreadCount > 99 ? "99+" : unreadCount}
            </Link>
          )}
          <Link
            href="/boekingen/nieuw"
            className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-[0.6875rem] uppercase tracking-[0.2em] text-background transition hover:bg-accent"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
            <span className="hidden sm:inline">Nieuwe boeking</span>
            <span className="sm:hidden">Nieuw</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
