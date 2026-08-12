import Image from "next/image";
import { PillButton } from "@/components/ui/PillButton";
import { heroServices } from "@/lib/content/services";
import { contact, media } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="hero"
      data-nav-dark
      className="on-dark relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden"
    >
      <Image
        src={media.heroBackground}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-[58%_center]"
      />
      {/* Legibility scrim — the source photograph is light at the edges. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-black/45 via-black/10 to-black/25"
      />

      <div className="container-page grid items-end gap-12 pb-[clamp(2.5rem,4.5vw,4rem)] pt-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,40%)] lg:gap-16">
        {/* ---- Headline ---- */}
        <div className="pb-[clamp(0rem,4vw,5rem)] lg:max-w-[42rem]">
          <h1 className="hero-in t-display text-white" style={{ animationDelay: "80ms" }}>
            Confident Smiles
            <br />
            Start Here
          </h1>
          <p
            className="hero-in mt-7 text-[var(--fs-lead)] leading-[1.4] text-white/80"
            style={{ animationDelay: "220ms" }}
          >
            Expert dental care tailored to keep
            <br className="hidden sm:block" /> your smile healthy, bright, and
            beautiful.
          </p>
          <div className="hero-in mt-9" style={{ animationDelay: "340ms" }}>
            <PillButton href={contact.phoneHref} external variant="scrim">
              Call Us Now
            </PillButton>
          </div>
        </div>

        {/* ---- Service index ---- */}
        <ul className="hero-in flex flex-col" style={{ animationDelay: "460ms" }}>
          {heroServices.map((service) => (
            <li
              key={service.label}
              className="flex items-center gap-4 border-b border-white/25 py-[clamp(0.7rem,1vw,0.95rem)]"
            >
              <Image
                src={service.icon}
                alt=""
                width={24}
                height={24}
                className="h-[22px] w-[22px] shrink-0 brightness-0 invert"
              />
              <span className="text-[var(--fs-lead)] tracking-[-0.015em] text-white">
                {service.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
