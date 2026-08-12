import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { BookingSection } from "@/components/sections/BookingSection";
import { Reveal } from "@/components/ui/ScrollReveal";
import { posts } from "@/lib/content/insights";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical dental health advice, treatment guides, and news from the Dentora team.",
  alternates: { canonical: "/insights" },
  openGraph: { title: `Insights – ${site.name}`, url: "/insights" },
};

export default function InsightsPage() {
  return (
    <>
      <div id="insights-intro">
        <PageHero
          eyebrow="Insights"
          title="Insights for healthier smiles"
          lead="Practical advice, honest treatment guides, and news from our clinic — written by the people who treat you."
        />
      </div>

      <div className="container-page pb-[clamp(3rem,6vw,6rem)]">
        <ul className="grid gap-x-[clamp(0.75rem,1.1vw,1.1rem)] gap-y-12 sm:grid-cols-2">
          {posts.map((post, i) => (
            <Reveal as="li" key={post.slug} delay={(i % 2) * 90}>
              <article>
                <Link href={`/insights/${post.slug}`} className="group block">
                  <div className="relative aspect-[16/11] overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-surface)]">
                    <Image
                      src={post.image}
                      alt={post.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 48vw"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-6 flex items-center gap-3 text-[var(--fs-label)] text-[var(--color-muted)]">
                    <span>{post.category}</span>
                    <span aria-hidden>·</span>
                    <time dateTime={post.date}>{post.dateDisplay}</time>
                  </p>
                  <h2 className="t-h3 mt-3 max-w-[24ch]">{post.title}</h2>
                  <p className="mt-3 max-w-[48ch] text-[var(--fs-body)] leading-[1.6] text-[var(--color-muted-strong)]">
                    {post.excerpt}
                  </p>
                </Link>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>

      <BookingSection />
    </>
  );
}
