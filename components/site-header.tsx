import Link from "next/link";
import { CTA } from "@/lib/site-copy";

export function SiteHeader() {
  return (
    <header className="border-b border-[color:var(--border)] bg-[color:var(--surface)]">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold tracking-tight text-[color:var(--text)]"
        >
          <span className="text-base leading-none text-[color:var(--accent)]" aria-hidden>
            🐾
          </span>
          Paws on Call
        </Link>
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium">
          <Link
            className="text-[color:var(--muted)] underline-offset-4 hover:text-[color:var(--accent)] hover:underline"
            href="/report"
            title={CTA.navFindHelp.title}
          >
            {CTA.navFindHelp.label}
          </Link>
          <Link
            className="text-[color:var(--muted)] underline-offset-4 hover:text-[color:var(--accent)] hover:underline"
            href="/register/vet"
            title={CTA.navVolunteerVet.title}
          >
            {CTA.navVolunteerVet.label}
          </Link>
          <Link
            className="text-[color:var(--muted)] underline-offset-4 hover:text-[color:var(--accent)] hover:underline"
            href="/register/org"
            title={CTA.navRegisterOrg.title}
          >
            {CTA.navRegisterOrg.label}
          </Link>
          <Link
            className="text-[color:var(--muted)] underline-offset-4 hover:text-[color:var(--accent)] hover:underline"
            href="/about"
            title="About Paws on Call — mission and how the app works."
          >
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
