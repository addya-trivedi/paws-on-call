import Link from "next/link";
import { AnimalCarousel } from "@/components/animal-carousel";
import { ExperienceNotice } from "@/components/experience-notice";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CTA } from "@/lib/site-copy";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[color:var(--background)]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:py-10">
        <section className="mx-auto max-w-3xl space-y-8">
          <div className="hero-panel space-y-4">
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-[color:var(--text)] sm:text-5xl">
              Injured animal nearby? Find people who can help—fast.
            </h1>
            <p className="text-pretty text-base leading-relaxed text-[color:var(--muted)] sm:text-lg">
              Paws on Call connects animal finders with volunteer veterinarians and rescue
              organisations across India. Tell us what you saw and where you are, then call helpers
              directly.
            </p>
          </div>

          <ExperienceNotice />

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/report"
              title={CTA.findHelp.title}
              className="btn-primary px-6 py-4 text-base"
            >
              {CTA.findHelp.label} →
            </Link>

            <Link
              href="/register/vet"
              title={CTA.volunteerVet.title}
              className="btn-secondary px-6 py-4 text-base"
            >
              {CTA.volunteerVet.label}
            </Link>

            <Link
              href="/register/org"
              title={CTA.registerOrg.title}
              className="btn-secondary px-6 py-4 text-base"
            >
              {CTA.registerOrg.label}
            </Link>
          </div>

          <AnimalCarousel />

          <div className="card">
            <h2 className="text-lg font-semibold text-[color:var(--text)]">How it works</h2>
            <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[color:var(--muted)]">
              <li>
                <span className="font-semibold text-[color:var(--text)]">1.</span> Share animal
                type and location (auto-detect, or enter city and pincode).
              </li>
              <li>
                <span className="font-semibold text-[color:var(--text)]">2.</span> See nearby vets
                and rescue orgs sorted by distance on a map and list.
              </li>
              <li>
                <span className="font-semibold text-[color:var(--text)]">3.</span> Contact them
                directly by phone.
              </li>
            </ol>
            <div className="mt-6">
              <Link
                className="text-sm font-semibold text-[color:var(--accent)] underline underline-offset-4 hover:text-[color:var(--accent-deep)]"
                href="/about"
                title="Learn how Paws on Call connects finders with volunteer vets and rescue organisations."
              >
                About Paws on Call
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
