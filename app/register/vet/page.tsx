import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { VetRegistrationForm } from "@/components/vet-registration-form";

export default function VetRegisterPage() {
  return (
    <PageShell
      title="Volunteer as a vet"
      intro={
        <p>
          Add your clinic details, street address, city, and pincode so finders nearby can reach you and see you on the map.
        </p>
      }
    >
      <VetRegistrationForm />

      <div className="mt-8">
        <Link className="text-sm font-semibold underline underline-offset-4" href="/">
          Back to home
        </Link>
      </div>
    </PageShell>
  );
}
