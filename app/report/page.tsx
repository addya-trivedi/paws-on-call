import { PageShell } from "@/components/page-shell";
import { ReportForm } from "@/components/report-form";

export default function ReportPage() {
  return (
    <PageShell
      title="Report what you found"
      intro={
        <p>
          Keep this quick—animal type and location are the essentials. Description helps, but it’s optional.
        </p>
      }
    >
      <ReportForm />

      <p className="form-hint mt-6 border-t border-[color:var(--border)] pt-4">
        Tip: if location detection fails (common on some browsers), enter your city and optionally
        pincode—India coverage uses OpenStreetMap geocoding.
      </p>
    </PageShell>
  );
}
