"use client";

import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import { IconButton } from "@/components/ui/IconButton";
import { testimonials } from "@/lib/content/people";

export function StatementQuote() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;

  const go = (delta: number) => setIndex((i) => (i + delta + total) % total);

  return (
    <section
      aria-label="What we stand for"
      className="border-y border-[var(--color-line)]"
    >
      <div className="grid lg:grid-cols-2">
        <div className="px-[var(--gutter)] py-[clamp(2.5rem,4vw,5rem)] lg:border-r lg:border-[var(--color-line)]">
          <h2 className="t-h2-sm hard-wrap">
            {"Delivering exceptional dental\ncare with expertise, compassion\nand results patients can trust."}
          </h2>
        </div>

        <div className="flex flex-col px-[var(--gutter)] pb-[clamp(2.5rem,4vw,5rem)] pt-[clamp(0rem,2vw,5rem)] lg:pt-[clamp(2.5rem,4vw,5rem)]">
          <blockquote
            key={index}
            className="quote-swap text-[clamp(1.15rem,1.55vw,1.75rem)] leading-[1.28] tracking-[-0.025em]"
          >
            <p className="hard-wrap">{testimonials[index].quote}</p>
          </blockquote>

          <div
            className="mt-auto flex items-center gap-2 pt-[clamp(2rem,5vw,6.5rem)]"
            role="group"
            aria-label="Testimonial navigation"
          >
            <IconButton label="Previous testimonial" onClick={() => go(-1)}>
              <ChevronLeftIcon />
            </IconButton>
            <IconButton label="Next testimonial" onClick={() => go(1)}>
              <ChevronRightIcon />
            </IconButton>
            <span aria-live="polite" className="sr-only">
              Testimonial {index + 1} of {total}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
