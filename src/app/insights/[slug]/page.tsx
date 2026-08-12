import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BookingSection } from "@/components/sections/BookingSection";
import { ArrowUpRightIcon } from "@/components/icons";
import { getPost, posts } from "@/lib/content/insights";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Not found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/insights/${post.slug}` },
    openGraph: {
      type: "article",
      title: `${post.title} - ${site.name}`,
      description: post.excerpt,
      url: `/insights/${post.slug}`,
      publishedTime: post.date,
      images: [{ url: post.image }],
    },
  };
}

export default async function InsightPage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <article id="intro">
        <div className="container-page pb-[clamp(2rem,4vw,3.5rem)] pt-[clamp(7.5rem,12vw,12rem)]">
          <p className="flex items-center gap-3 text-[var(--fs-label)] text-[var(--color-muted)]">
            <span>{post.category}</span>
            <span aria-hidden>·</span>
            <time dateTime={post.date}>{post.dateDisplay}</time>
          </p>
          <h1 className="t-display mt-6 max-w-[20ch]">{post.title}</h1>
          <p className="t-lead mt-7 max-w-[60ch]">{post.excerpt}</p>
        </div>

        <div className="container-page">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-surface)]">
            <Image
              src={post.image}
              alt={post.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="container-page py-[clamp(3rem,6vw,6rem)]">
          <div className="mx-auto flex max-w-[68ch] flex-col gap-6">
            {post.body.map((block, i) => {
              if (block.type === "h2")
                return (
                  <h2 key={i} className="t-h2-sm mt-6">
                    {block.text}
                  </h2>
                );
              if (block.type === "h3")
                return (
                  <h3 key={i} className="t-h3 mt-4">
                    {block.text}
                  </h3>
                );
              return (
                <p
                  key={i}
                  className="text-[var(--fs-lead)] leading-[1.6] text-[var(--color-ink-70)]"
                >
                  {block.text}
                </p>
              );
            })}
          </div>
        </div>
      </article>

      <section aria-label="More insights" className="container-page pb-[clamp(3rem,6vw,6rem)]">
        <h2 className="t-h3 border-t border-[var(--color-line)] pt-10">
          Keep reading
        </h2>
        <ul className="mt-8 grid gap-8 sm:grid-cols-2">
          {others.map((other) => (
            <li key={other.slug}>
              <Link
                href={`/insights/${other.slug}`}
                className="group flex items-start justify-between gap-6 rounded-[var(--radius-card)] bg-[var(--color-surface)] p-6"
              >
                <span>
                  <span className="block text-[var(--fs-label)] text-[var(--color-muted)]">
                    {other.category}
                  </span>
                  <span className="t-h4 mt-2 block max-w-[24ch]">{other.title}</span>
                </span>
                <ArrowUpRightIcon
                  size={22}
                  className="mt-1 shrink-0 transition-transform duration-400 ease-[var(--ease-out-soft)] group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <BookingSection />
    </>
  );
}
