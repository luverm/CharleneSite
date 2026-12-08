"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PopMenu } from "@/components/pop-menu";
import { LipsMark } from "@/components/art/line-art";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/diensten", label: "Diensten" },
  { href: "/portfolio", label: "Portfolio" },
];

export function SiteMenu({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  return (
    <PopMenu open={open} onOpenChange={setOpen} title={name}>
      <LipsMark className="mx-auto mt-4 h-5 w-10" />

      <nav className="mt-10 flex flex-col items-center gap-5">
        {LINKS.map((l, i) => {
          const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              onClick={close}
              aria-current={active ? "page" : undefined}
              className="group flex items-baseline gap-3 font-serif text-4xl leading-none transition-colors hover:text-accent"
            >
              <span className="font-sans text-[0.625rem] tracking-[0.2em] text-muted-foreground">
                0{i + 1}
              </span>
              <span className={active ? "italic" : undefined}>{l.label}</span>
            </Link>
          );
        })}
      </nav>

      <Link
        href="/boeken"
        onClick={close}
        className="mx-auto mt-12 inline-flex items-center justify-center rounded-full bg-accent px-8 py-3.5 text-[0.6875rem] uppercase tracking-[0.28em] text-accent-foreground transition hover:bg-foreground"
      >
        Boek een afspraak
      </Link>

      <button
        type="button"
        onClick={() => {
          close();
          window.dispatchEvent(new CustomEvent("hbj:open-chat"));
        }}
        className="ink-link mx-auto mt-6 pb-1 text-sm text-muted-foreground hover:text-foreground"
      >
        Stel {name} een vraag
      </button>
    </PopMenu>
  );
}
