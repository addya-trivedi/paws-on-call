import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function PageShell({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[color:var(--background)]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:py-10">
        <div className="mx-auto max-w-2xl space-y-6">
          <header className="space-y-2">
            <h1 className="text-2xl font-semibold tracking-tight text-[color:var(--text)] sm:text-3xl">
              {title}
            </h1>
            {intro ? (
              <div className="text-sm leading-relaxed text-[color:var(--muted)] sm:text-base">
                {intro}
              </div>
            ) : null}
          </header>

          <div className="card">{children}</div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
