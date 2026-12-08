import Link from "next/link";
import {
  formatDuration,
  formatPrice,
  type Service,
} from "@/lib/services-format";

/**
 * Services as a salon price list: name, a dotted leader, the price.
 * Duration and description sit underneath; the whole row links to booking
 * (when the service is bookable online) and the name turns lipstick red
 * on hover.
 */
export function ServiceList({ services }: { services: Service[] }) {
  return (
    <ul className="border-t border-foreground/15">
      {services.map((s) => (
        <li key={s.id} className="border-b border-foreground/15">
          <ServiceRow service={s} />
        </li>
      ))}
    </ul>
  );
}

function ServiceRow({ service }: { service: Service }) {
  const body = (
    <>
      <div className="flex items-baseline gap-4">
        <h3 className="font-serif text-2xl leading-tight transition-colors duration-300 group-hover:text-accent sm:text-[1.75rem]">
          {service.name}
        </h3>
        <span
          aria-hidden
          className="mb-1.5 min-w-6 flex-1 border-b border-dotted border-foreground/30"
        />
        <span className="font-serif text-2xl tabular-nums sm:text-[1.75rem]">
          {formatPrice(service.price_cents)}
        </span>
      </div>
      <div className="mt-2 flex items-start justify-between gap-6">
        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
          {service.description ? `${service.description} · ` : ""}
          {formatDuration(service.duration_min)}
        </p>
        {service.is_online_bookable && (
          <span className="eyebrow shrink-0 translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:text-accent group-hover:opacity-100 group-focus-visible:opacity-100">
            Boek →
          </span>
        )}
      </div>
    </>
  );

  if (!service.is_online_bookable) {
    return <div className="py-7">{body}</div>;
  }
  return (
    <Link
      href={`/boeken?dienst=${service.slug}`}
      aria-label={`${service.name} boeken`}
      className="group block py-7 outline-none"
    >
      {body}
    </Link>
  );
}
