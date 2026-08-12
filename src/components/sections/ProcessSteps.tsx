"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { processSteps } from "@/lib/content/services";
import { media } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * "Your experience made easy" — a section that pins for the length of the
 * sequence and advances a step per viewport of scroll. Scroll position is the
 * only input, so it behaves identically with reduced motion enabled.
 */
export function ProcessSteps() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.min(
        Math.max(-el.getBoundingClientRect().top / scrollable, 0),
        0.9999,
      );
      setActive(Math.floor(progress * processSteps.length));
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      style={{ height: `${processSteps.length * 100}svh` }}
      className="relative"
    >
      <section
        data-nav-dark
        aria-label="Your experience made easy"
        className="on-dark sticky top-0 flex h-[100svh] flex-col items-center justify-center overflow-hidden"
      >
        <Image
          src={media.processBackdrop}
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-black/45" />

        <div className="container-page absolute top-[clamp(6rem,11vh,9rem)] left-0 flex w-full justify-center">
          <Eyebrow tone="light">Your experience made easy</Eyebrow>
        </div>

        <div className="container-page relative flex w-full justify-center">
          {/* Sized to the tallest step so the block never shifts height. */}
          <div className="grid">
            {processSteps.map((step, i) => (
              <p
                key={step.n}
                aria-hidden={i !== active}
                className={cn(
                  "t-h2-sm hard-wrap col-start-1 row-start-1 text-center text-white",
                  "transition-all duration-700 ease-[var(--ease-out-soft)]",
                  i === active
                    ? "opacity-100 blur-none"
                    : "pointer-events-none opacity-0 blur-[6px]",
                )}
              >
                {step.text}
              </p>
            ))}
          </div>
        </div>

        <div className="absolute bottom-[clamp(2rem,5vh,3.5rem)] left-1/2 -translate-x-1/2">
          <span
            aria-hidden
            className="grid h-9 w-9 place-items-center rounded-full border border-white/55 text-[var(--fs-label)] text-white"
          >
            {processSteps[active].n}
          </span>
          <span className="sr-only">
            Step {processSteps[active].n} of {processSteps.length}
          </span>
        </div>
      </section>
    </div>
  );
}
