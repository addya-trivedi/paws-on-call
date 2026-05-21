import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export default function AboutPage() {
  return (
    <PageShell
      title="About Paws on Call"
      intro={
        <p>
          Connecting animal finders with volunteer vets and rescue organisations across India.
        </p>
      }
    >
      <div className="max-w-2xl space-y-10">
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-[color:var(--text)]">Paws on Call</h2>
          <p className="text-sm leading-relaxed text-[color:var(--muted)]">
            Every year, thousands of injured animals are left without help — not because people
            don&apos;t care, but because they don&apos;t know who to call. Paws on Call changes
            that.
          </p>
        </section>

        <section className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-base font-semibold text-[color:var(--text)]">Location-first</h3>
            <p className="text-sm leading-relaxed text-[color:var(--muted)]">
              Surfaces the nearest vets and rescue orgs automatically — no searching, no scrolling.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-semibold text-[color:var(--text)]">No sign-up needed</h3>
            <p className="text-sm leading-relaxed text-[color:var(--muted)]">
              Anyone can report an injured animal instantly. No account, no login, no friction.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-semibold text-[color:var(--text)]">Volunteer-powered</h3>
            <p className="text-sm leading-relaxed text-[color:var(--muted)]">
              Vets and rescue organisations self-register to be discoverable when animals need them
              most.
            </p>
          </div>
        </section>

        <blockquote className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] px-5 py-4 text-sm italic leading-relaxed text-[color:var(--text)]">
          &ldquo;We built Paws on Call for the person standing on the street, phone in hand, not
          knowing who to call. One form. Sixty seconds. Real help.&rdquo;
        </blockquote>

        <div>
          <Link className="text-sm font-semibold underline underline-offset-4" href="/">
            Back to home
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
