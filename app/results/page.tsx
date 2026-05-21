import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { ResultsView } from "@/components/results-view";

function pickFirst(value: string | string[] | undefined) {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value[0];
  return undefined;
}

export default function ResultsPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const latRaw = pickFirst(searchParams.lat);
  const lngRaw = pickFirst(searchParams.lng) ?? pickFirst(searchParams.Ing);

  const lat = latRaw !== undefined ? Number(latRaw) : NaN;
  const lng = lngRaw !== undefined ? Number(lngRaw) : NaN;

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return (
      <PageShell
        title="We need your location"
        intro={<p>To show nearby helpers, open this page after submitting the short report form.</p>}
      >
        <div className="flex flex-wrap gap-3">
          <Link
            href="/report"
            className="btn-primary"
          >
            Go to report form
          </Link>
          <Link
            href="/"
            className="btn-secondary"
          >
            Back to home
          </Link>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell
      title="Nearby helpers"
      intro={
        <p>
          Lists are sorted by distance. Animal types are informational labels only—please call ahead.
        </p>
      }
    >
      <ResultsView lat={lat} lng={lng} />
    </PageShell>
  );
}
