"use client";

import { useEffect } from "react";

/**
 * One observer for every `[data-reveal]` element on the page, rather than a
 * client component per element. Elements are hidden by CSS only when the `js`
 * class is present (set by a blocking script in <head>), so a no-JS render
 * still shows all content.
 */
export function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("js");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );

    const watch = () => {
      document
        .querySelectorAll<HTMLElement>('[data-reveal=""]')
        .forEach((el) => observer.observe(el));
    };

    watch();

    // Catch nodes added by client-side navigation or lazy sections.
    const mutations = new MutationObserver(watch);
    mutations.observe(document.body, { childList: true, subtree: true });

    // Safety net: never leave content permanently invisible.
    const failsafe = window.setTimeout(() => {
      document
        .querySelectorAll<HTMLElement>('[data-reveal=""]')
        .forEach((el) => {
          const box = el.getBoundingClientRect();
          if (box.top < window.innerHeight) el.setAttribute("data-reveal", "in");
        });
    }, 1200);

    return () => {
      observer.disconnect();
      mutations.disconnect();
      window.clearTimeout(failsafe);
    };
  }, []);

  return null;
}

/** Convenience wrapper so sections read declaratively. */
export function Reveal({
  as: Tag = "div",
  delay = 0,
  className,
  children,
}: {
  as?: React.ElementType;
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag
      data-reveal=""
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
      className={className}
    >
      {children}
    </Tag>
  );
}
