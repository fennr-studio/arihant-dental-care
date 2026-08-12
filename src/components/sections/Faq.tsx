"use client";

import { useState } from "react";
import { PlusIcon } from "@/components/icons";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";
import { faqs } from "@/lib/content/people";
import { cn } from "@/lib/utils";

export function Faq({ showCta = true }: { showCta?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-tight">
      <div className="container-page grid items-start gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-16">
        <div className="lg:sticky lg:top-32">
          <Eyebrow>Frequently asked questions</Eyebrow>
          <h2 className="t-h2 hard-wrap mt-7">
            {"Everything You Need to\nKnow Before Your Visit"}
          </h2>
          {showCta && (
            <div className="mt-9">
              <PillButton href="/contact" variant="slate">
                Contact for More
              </PillButton>
            </div>
          )}
        </div>

        <ul className="border-t border-[var(--color-line)]">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className="border-b border-[var(--color-line)]">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-trigger-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="t-h4">{item.q}</span>
                    <span
                      aria-hidden
                      className={cn(
                        "grid h-8 w-8 shrink-0 place-items-center rounded-full",
                        "bg-[var(--color-surface)] text-[var(--color-ink)]",
                        "transition-transform duration-400 ease-[var(--ease-out-soft)]",
                        isOpen && "rotate-45",
                      )}
                    >
                      <PlusIcon size={16} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${i}`}
                  hidden={!isOpen}
                  className="grid"
                >
                  <p className="max-w-[60ch] pb-7 pr-10 text-[var(--fs-body)] leading-[1.6] text-[var(--color-muted-strong)]">
                    {item.a}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
