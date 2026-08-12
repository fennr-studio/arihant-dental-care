import { PillButton } from "@/components/ui/PillButton";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70svh] flex-col justify-center py-32">
      <p className="text-[var(--fs-label)] text-[var(--color-muted)]">404</p>
      <h1 className="t-display mt-6 max-w-[16ch]">
        That page has moved on.
      </h1>
      <p className="t-lead mt-6 max-w-[46ch]">
        The link you followed doesn&rsquo;t lead anywhere. Head back to the
        homepage, or book an appointment and we&rsquo;ll take it from there.
      </p>
      <div className="mt-9">
        <PillButton href="/" variant="slate">
          Back to home
        </PillButton>
      </div>
    </section>
  );
}
