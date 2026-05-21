import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { OrgRegistrationForm } from "@/components/org-registration-form";

export default function OrgRegisterPage() {
  return (
    <PageShell
      title="Register your animal rescue organisation"
      intro={
        <p>
          List your rescue organisation with street address, city, and pincode so people can contact you and find you on the map during emergencies.
        </p>
      }
    >
      <OrgRegistrationForm />

      <div className="mt-8">
        <Link className="text-sm font-semibold underline underline-offset-4" href="/">
          Back to home
        </Link>
      </div>
    </PageShell>
  );
}
