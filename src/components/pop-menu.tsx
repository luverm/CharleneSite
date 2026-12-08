"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";

/**
 * The one menu pattern of the site: a tall arched panel — like the salon
 * mirrors — that rises over a softly blurred page. Used for the public
 * navigation and for the admin menu.
 *
 * The trigger is a word ("Menu") plus two hairlines, not a hamburger icon.
 * Esc, a click outside or the close button closes it; focus is trapped
 * while open (Base UI dialog).
 */
export function PopMenu({
  open,
  onOpenChange,
  title,
  triggerLabel = "Menu",
  triggerClassName,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  triggerLabel?: string;
  triggerClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger
        className={
          "group inline-flex items-center gap-3 py-2 text-[0.6875rem] uppercase tracking-[0.32em] text-foreground " +
          (triggerClassName ?? "")
        }
      >
        <span>{triggerLabel}</span>
        <span aria-hidden className="flex w-7 flex-col gap-[5px]">
          <span className="h-px w-full bg-current transition-all duration-500 group-hover:w-1/2" />
          <span className="h-px w-2/3 self-end bg-current transition-all duration-500 group-hover:w-full" />
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-[#2a2320]/25 backdrop-blur-[6px] transition-opacity duration-500 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup
          className={
            "arch fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[min(26rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 flex-col overflow-y-auto bg-card text-card-foreground shadow-[0_40px_120px_-30px_rgb(42_35_32/0.45)] outline-none " +
            "transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] " +
            "data-[starting-style]:translate-y-[calc(-50%+2.5rem)] data-[starting-style]:opacity-0 " +
            "data-[ending-style]:translate-y-[calc(-50%+1.5rem)] data-[ending-style]:opacity-0"
          }
        >
          {/* inner hairline arch, like a mirror frame */}
          <div
            aria-hidden
            className="arch pointer-events-none absolute inset-3 border border-border"
          />
          <div className="relative flex flex-1 flex-col px-10 pb-24 pt-24 text-center">
            <Dialog.Title className="eyebrow">{title}</Dialog.Title>
            {children}
          </div>
          <Dialog.Close
            aria-label="Sluiten"
            className="absolute bottom-6 left-1/2 inline-flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full text-muted-foreground transition hover:text-foreground"
          >
            <X className="h-4 w-4" strokeWidth={1.25} />
          </Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
