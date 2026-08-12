"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { CloseIcon, MenuIcon, PlusIcon } from "@/components/icons";
import { contact, primaryNav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

/**
 * The wordmark is the only part of the header that changes colour: it is white
 * over dark full-bleed sections and near-black over the white page body. Dark
 * sections opt in with `data-nav-dark`, and an observer watches the strip of
 * viewport the header actually occupies.
 */
function useOverDarkSection(initial: boolean) {
  const [dark, setDark] = useState(initial);

  useEffect(() => {
    const targets = document.querySelectorAll("[data-nav-dark]");
    if (targets.length === 0) {
      setDark(false);
      return;
    }

    // Header band height, in px — must match the observer's rootMargin.
    const band = () => window.innerHeight * 0.08;

    // Measure once up front so the first frame after hydration is correct
    // rather than waiting for the observer's first callback.
    const measure = () => {
      const limit = band();
      setDark(
        Array.from(targets).some((el) => {
          const rect = el.getBoundingClientRect();
          return rect.top < limit && rect.bottom > 0;
        }),
      );
    };
    measure();

    const overlapping = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) overlapping.add(entry.target);
          else overlapping.delete(entry.target);
        }
        setDark(overlapping.size > 0);
      },
      // Collapse the root to the top 8% of the viewport — the band the header
      // occupies. A zero-height root never reports an intersection, so the
      // band needs real height.
      { rootMargin: "0px 0px -92% 0px", threshold: 0 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return dark;
}

export function SiteHeader() {
  const pathname = usePathname();
  const overDark = useOverDarkSection(pathname === "/");
  const [menuOpen, setMenuOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, close]);

  const scrim =
    "bg-[var(--scrim)] backdrop-blur-[14px] transition-colors duration-300 ease-[var(--ease-out-soft)]";

  return (
    <header className="on-dark pointer-events-none fixed inset-x-0 top-0 z-50">
      <div
        className="container-page grid grid-cols-[1fr_auto_1fr] items-center"
        style={{ paddingTop: "var(--header-inset)" }}
      >
        {/* ---- Left: primary navigation ---- */}
        <nav aria-label="Primary" className="pointer-events-auto justify-self-start">
          <ul
            className={cn(
              "hidden items-center gap-0.5 rounded-[var(--radius-pill-outer)] p-[4px] md:flex",
              scrim,
            )}
          >
            {primaryNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-[var(--radius-pill-inner)] px-3.5 leading-none",
                      "text-[var(--fs-label)] transition-all duration-300 ease-[var(--ease-out-soft)]",
                      "flex h-9 items-center",
                      active
                        ? "bg-white text-[var(--color-ink)]"
                        : "text-white/85 hover:text-white hover:bg-white/12",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className={cn(
              "grid h-11 w-11 place-items-center rounded-[var(--radius-btn)] text-white md:hidden",
              scrim,
            )}
          >
            <MenuIcon />
            <span className="sr-only">Open menu</span>
          </button>
        </nav>

        {/* ---- Centre: wordmark ---- */}
        <Link
          href="/"
          className={cn(
            "pointer-events-auto justify-self-center text-[clamp(1.25rem,1.5vw,1.6rem)]",
            "font-bold leading-none tracking-[-0.035em]",
            "transition-colors duration-400 ease-[var(--ease-out-soft)]",
            overDark ? "text-white" : "text-[var(--color-ink)]",
          )}
        >
          {site.name}
        </Link>

        {/* ---- Right: booking CTA ---- */}
        <div className="pointer-events-auto flex items-stretch gap-[3px] justify-self-end">
          <Link
            href="/contact"
            className={cn(
              "hidden h-11 items-center rounded-[var(--radius-btn)] px-5 text-[var(--fs-label)]",
              "leading-none text-white hover:bg-[var(--scrim-strong)] sm:flex",
              scrim,
            )}
          >
            Book an Appointment
          </Link>
          <Link
            href="/contact"
            aria-label="Book an appointment"
            className={cn(
              "grid h-11 w-11 place-items-center rounded-[var(--radius-btn)] text-white",
              "hover:bg-[var(--scrim-strong)]",
              scrim,
            )}
          >
            <PlusIcon />
          </Link>
        </div>
      </div>

      {/* ---- Mobile menu ---- */}
      <div
        id="mobile-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!menuOpen}
        className={cn(
          "pointer-events-auto fixed inset-0 z-50 flex flex-col bg-[var(--color-ink)] text-white",
          "px-[var(--gutter)] pb-10 pt-[var(--header-inset)]",
        )}
      >
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold tracking-[-0.035em]">{site.name}</span>
          <button
            type="button"
            onClick={close}
            className="grid h-11 w-11 place-items-center rounded-[var(--radius-btn)] bg-white/10"
          >
            <CloseIcon />
            <span className="sr-only">Close menu</span>
          </button>
        </div>

        <ul className="mt-14 flex flex-col gap-1">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "block py-3 text-[clamp(2rem,9vw,2.75rem)] font-bold tracking-[-0.035em]",
                  isActive(pathname, item.href) ? "text-white" : "text-white/55",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-col gap-3 pt-10">
          <Link
            href="/contact"
            className="flex h-13 items-center justify-center rounded-[var(--radius-btn)] bg-white py-4 text-[var(--color-ink)]"
          >
            Book an Appointment
          </Link>
          <a href={contact.phoneHref} className="py-2 text-center text-white/70">
            {contact.phoneDisplay}
          </a>
        </div>
      </div>
    </header>
  );
}
