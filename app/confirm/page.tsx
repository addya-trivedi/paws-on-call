import Link from "next/link";
import { PageShell } from "@/components/page-shell";

function pickFirst(value: string | string[] | undefined) {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value[0];
  return undefined;
}

const UUID_LIKE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default function ConfirmPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const kind = pickFirst(searchParams.kind);
  const ref = pickFirst(searchParams.ref);

  const validKind = kind === "vet" || kind === "org";
  const validRef = typeof ref === "string" && UUID_LIKE.test(ref);

  return (
    <PageShell title="Thank you" intro={<p>Your registration details were saved.</p>}>
      {!validKind || !validRef ? (
        <div className="max-w-xl space-y-4 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
          <p className="text-sm leading-relaxed text-[color:var(--muted)]">
            If you arrived here directly, open this page again after submitting the registration form so your confirmation reference can appear.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/register/vet"
              className="btn-primary"
            >
              Vet registration
            </Link>
            <Link
              href="/register/org"
              className="btn-secondary"
            >
              Organisation registration
            </Link>
          </div>
        </div>
      ) : (
        <div className="max-w-xl space-y-4 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
          <p className="text-sm leading-relaxed text-[color:var(--text)]">
            {kind === "vet"
              ? "Thanks for volunteering as a veterinarian."
              : "Thanks for registering your rescue organisation."}{" "}
            Save this reference number if you need it later:
          </p>
          <p className="rounded-lg bg-[color:var(--background)] px-4 py-3 font-mono text-sm font-semibold text-[color:var(--text)] ring-1 ring-[color:var(--border)]">
            {ref}
          </p>
          <div className="pt-2">
            <Link href="/" className="btn-primary">
              Back to home
            </Link>
          </div>
        </div>
      )}
    </PageShell>
  );
}
