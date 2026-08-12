import Link from "next/link";
import { contact, footerNav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-[var(--color-slate)] text-white">
      <div className="container-page pt-[clamp(3.5rem,7vw,8.5rem)]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4 md:gap-x-4">
          {footerNav.map((group) => (
            <nav key={group.heading} aria-label={group.heading}>
              <h2 className="text-[var(--fs-body)] font-normal tracking-[-0.01em] text-white/55">
                {group.heading}
              </h2>
              <ul className="mt-7 flex flex-col gap-3.5">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-[var(--fs-lead)] tracking-[-0.015em] text-white/95 transition-opacity duration-300 hover:opacity-65"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="text-[var(--fs-body)] font-normal tracking-[-0.01em] text-white/55">
              Get In Touch
            </h2>
            <ul className="mt-7 flex flex-col gap-5">
              <li>
                <a
                  href={contact.phoneHref}
                  className="text-[var(--fs-lead)] tracking-[-0.015em] text-white/95 transition-opacity duration-300 hover:opacity-65"
                >
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={contact.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-[var(--fs-lead)] leading-[1.35] tracking-[-0.015em] text-white/95 transition-opacity duration-300 hover:opacity-65"
                >
                  {contact.addressLine1}
                  <br />
                  {contact.addressLine2}
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <div className="overflow-hidden rounded-[var(--radius-media)] bg-white/15">
              <iframe
                src={contact.mapEmbed}
                title={`Map showing ${site.name} at ${contact.addressLine1}, ${contact.addressLine2}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[242px] w-full border-0"
              />
            </div>
          </div>
        </div>

        {/* Oversized wordmark — sized to run edge to edge at every width. */}
        <div className="mt-[clamp(3rem,8vw,10rem)] overflow-hidden">
          <p
            aria-hidden
            className="whitespace-nowrap font-black leading-[0.78] tracking-[-0.045em] text-white"
            style={{ fontSize: "min(20.2vw, 19.4rem)" }}
          >
            {site.wordmark}
          </p>
          <span className="sr-only">{site.name}</span>
        </div>
      </div>

      <div className="container-page">
        <div className="mt-8 border-t border-white/25 py-8 text-center">
          <p className="text-[var(--fs-label)] text-white/80">{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
