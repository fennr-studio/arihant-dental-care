"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/ScrollReveal";
import { reasons } from "@/lib/content/services";
import { cn } from "@/lib/utils";

export function WhyChooseUs() {
  const [index, setIndex] = useState(0);
  const total = reasons.length;
  const active = reasons[index];

  const go = (delta: number) => setIndex((i) => (i + delta + total) % total);

  return (
    <section id="why-choose-us" className="section-tight">
      <div className="container-page grid items-start gap-12 lg:grid-cols-2 lg:gap-10">
        {/* ---- Copy + control ---- */}
        <div>
          <Reveal>
            <Eyebrow>You&apos;re at the right place</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="t-h2 hard-wrap mt-7">
              {"Why Thousands of Patients\nContinue to Choose Our Clinic"}
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="t-lead hard-wrap mt-7">
              {"Combining advanced technology, compassionate care, and years of\nexpertise to deliver exceptional dental experiences for every patient."}
            </p>
          </Reveal>

          <Reveal delay={200}>
            <div
              className="mt-9 inline-flex items-stretch overflow-hidden rounded-[var(--radius-btn)] bg-[var(--color-surface)]"
              role="group"
              aria-label="Reasons to choose Dentora"
            >
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous reason"
                className="grid w-11 place-items-center text-[var(--color-ink-70)] transition-colors duration-300 hover:bg-[#e4e4e4]"
              >
                <ChevronLeftIcon />
              </button>
              <span
                aria-live="polite"
                className="flex min-w-[11rem] items-center justify-center px-5 py-3.5 text-center text-[var(--fs-body)] leading-none"
              >
                {active.label}
              </span>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next reason"
                className="grid w-11 place-items-center bg-[#c9c9c9] text-white transition-colors duration-300 hover:bg-[#b5b5b5]"
              >
                <ChevronRightIcon />
              </button>
            </div>
          </Reveal>
        </div>

        {/* ---- Thumbnail strip + feature image ---- */}
        <Reveal delay={120} className="flex gap-3 lg:gap-[14px]">
          <ul className="flex w-[clamp(3rem,4.4vw,4rem)] shrink-0 flex-col gap-2">
            {reasons.map((reason, i) => (
              <li key={reason.label}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show ${reason.label}`}
                  aria-pressed={i === index}
                  className={cn(
                    "relative block aspect-square w-full overflow-hidden rounded-[9px]",
                    "transition-opacity duration-400 ease-[var(--ease-out-soft)]",
                    i === index ? "opacity-100" : "opacity-45 hover:opacity-75",
                  )}
                >
                  <Image
                    src={reason.image}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </button>
              </li>
            ))}
          </ul>

          <figure className="relative min-w-0 flex-1 overflow-hidden rounded-[var(--radius-media)] bg-[var(--color-surface)]">
            <div className="aspect-[13/12] w-full">
              {reasons.map((reason, i) => (
                <Image
                  key={reason.label}
                  src={reason.image}
                  alt={reason.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 44vw"
                  className={cn(
                    "object-cover transition-opacity duration-600 ease-[var(--ease-out-soft)]",
                    i === index ? "opacity-100" : "opacity-0",
                  )}
                />
              ))}
            </div>
            <figcaption className="sr-only">{active.alt}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
