"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { contact, media } from "@/lib/site";
import { cn } from "@/lib/utils";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const TIMES = ["9AM", "10AM", "11AM", "12PM", "2PM", "3PM", "4PM", "5PM", "6PM"];

/**
 * Integration point. Set NEXT_PUBLIC_BOOKING_ENDPOINT to a URL that accepts a
 * JSON POST of { name, email, day, time }. Until that exists the form validates
 * and then tells the visitor how to reach the clinic — it never fakes a
 * successful submission.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_BOOKING_ENDPOINT;

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "unconfigured" }
  | { kind: "error"; message: string };

const fieldClass =
  "h-12 w-full rounded-[var(--radius-field)] bg-[var(--color-surface-2)] px-4 " +
  "text-[var(--fs-body)] text-[var(--color-ink)] placeholder:text-[var(--color-muted)] " +
  "border border-transparent transition-colors duration-300 " +
  "focus:border-[var(--color-slate)] focus:outline-none";

const labelClass = "block text-[var(--fs-body)] text-[var(--color-ink)]";

export function BookingSection() {
  const uid = useId();
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));

    if (!ENDPOINT) {
      setStatus({ kind: "unconfigured" });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error(`Request failed (${response.status})`);
      setStatus({ kind: "sent" });
      event.currentTarget.reset();
    } catch (error) {
      setStatus({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong sending your request.",
      });
    }
  }

  return (
    <section id="booking" className="section-tight">
      <div className="container-page grid items-stretch gap-10 lg:grid-cols-2 lg:gap-[clamp(2rem,3vw,3.5rem)]">
        <div className="relative min-h-[420px] overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-surface)] lg:min-h-full">
          <Image
            src={media.bookingPortrait}
            alt="Arihant surgeon concentrating during a procedure"
            fill
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="object-cover"
          />
        </div>

        <div className="lg:py-[clamp(1rem,3vw,4rem)]">
          <h2 className="t-h2-sm hard-wrap">
            {"Your smile is in\nexperienced hands."}
          </h2>
          <p className="t-lead hard-wrap mt-6">
            {"Choose a convenient time online or by phone\n— we\u2019ll match you with the right specialist."}
          </p>

          <form onSubmit={onSubmit} noValidate={false} className="mt-9 flex flex-col gap-5">
            <div>
              <label htmlFor={`${uid}-name`} className={labelClass}>
                Name
              </label>
              <input
                id={`${uid}-name`}
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your Name"
                className={cn(fieldClass, "mt-2.5")}
              />
            </div>

            <div>
              <label htmlFor={`${uid}-email`} className={labelClass}>
                Email
              </label>
              <input
                id={`${uid}-email`}
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="jane@framer.com"
                className={cn(fieldClass, "mt-2.5")}
              />
            </div>

            <div>
              <label htmlFor={`${uid}-day`} className={labelClass}>
                Appointment Day
              </label>
              <select
                id={`${uid}-day`}
                name="day"
                required
                defaultValue=""
                className={cn(fieldClass, "mt-2.5 appearance-none bg-[right_1rem_center] bg-no-repeat")}
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8' fill='none'%3E%3Cpath d='M1 1.5 6 6.5l5-5' stroke='%239a9a9a' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
                }}
              >
                <option value="" disabled>
                  Select…
                </option>
                {DAYS.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${uid}-time`} className={labelClass}>
                Appointment Time
              </label>
              <select
                id={`${uid}-time`}
                name="time"
                required
                defaultValue=""
                className={cn(fieldClass, "mt-2.5 appearance-none bg-[right_1rem_center] bg-no-repeat")}
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8' fill='none'%3E%3Cpath d='M1 1.5 6 6.5l5-5' stroke='%239a9a9a' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
                }}
              >
                <option value="" disabled>
                  Select…
                </option>
                {TIMES.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={status.kind === "sending"}
              className={cn(
                "mt-3 h-13 w-full rounded-[var(--radius-field)] py-4 text-white",
                "bg-[color-mix(in_srgb,var(--color-slate)_58%,white)]",
                "transition-colors duration-300 ease-[var(--ease-out-soft)]",
                "hover:bg-[var(--color-slate)] disabled:opacity-60",
              )}
            >
              {status.kind === "sending" ? "Sending…" : "Submit"}
            </button>

            <p aria-live="polite" className="min-h-6 text-[var(--fs-label)]">
              {status.kind === "sent" && (
                <span className="text-[var(--color-slate)]">
                  Request received. We&apos;ll confirm your appointment by email.
                </span>
              )}
              {status.kind === "unconfigured" && (
                <span className="text-[var(--color-muted-strong)]">
                  Online booking isn&apos;t connected yet. Call us on{" "}
                  <a href={contact.phoneHref} className="text-[var(--color-ink)] underline">
                    {contact.phoneDisplay}
                  </a>{" "}
                  and we&apos;ll book you in.
                </span>
              )}
              {status.kind === "error" && (
                <span className="text-[#b04a3f]">{status.message}</span>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
