"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import type { AnimalType } from "@/lib/animal-types";
import { orgBodySchema } from "@/lib/schemas";
import {
  AnimalTypePicker,
  FormActions,
  FormField,
  formControlClass,
  inlineValidationFormOptions,
  INDIAN_PHONE_DIGITS,
  INDIAN_PINCODE_DIGITS,
  registrationContactPlaceholders,
  useDigitsField,
} from "@/components/ui/form-fields";

type OrgFormValues = {
  org_name: string;
  contact_person: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  animal_types: AnimalType[];
  description?: string;
};

export function OrgRegistrationForm() {
  const router = useRouter();
  const resolver = useMemo(() => zodResolver(orgBodySchema), []);

  const form = useForm<OrgFormValues>({
    ...inlineValidationFormOptions,
    resolver,
    defaultValues: {
      org_name: "",
      contact_person: "",
      phone: "",
      email: "",
      address: "",
      city: "",
      pincode: "",
      animal_types: [],
      description: "",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    const res = await fetch("/api/orgs", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...values,
        description: values.description?.trim() ? values.description.trim() : undefined,
      }),
    });

    const payload = (await res.json()) as { error?: string; id?: string };

    if (!res.ok || !payload.id) {
      form.setError("root", {
        message: payload.error ?? "Something went wrong. Please try again.",
      });
      return;
    }

    router.push(`/confirm?kind=org&ref=${encodeURIComponent(payload.id)}`);
  });

  const errors = form.formState.errors;
  const phoneField = useDigitsField(form, "phone", INDIAN_PHONE_DIGITS);
  const pincodeField = useDigitsField(form, "pincode", INDIAN_PINCODE_DIGITS);

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <noscript>
        <p className="form-hint rounded-xl border border-[color:var(--border)] bg-[color:var(--background)] p-3">
          Please enable JavaScript to submit this registration form with validation.
        </p>
      </noscript>

      <FormField
        label="Organisation name"
        htmlFor="org_name"
        required
        error={errors.org_name?.message as string | undefined}
      >
        <input id="org_name" className={formControlClass} {...form.register("org_name")} />
      </FormField>

      <FormField
        label="Contact person name"
        htmlFor="contact_person"
        required
        error={errors.contact_person?.message as string | undefined}
      >
        <input
          id="contact_person"
          className={formControlClass}
          {...form.register("contact_person")}
        />
      </FormField>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          label="Phone number"
          htmlFor="phone"
          required
          error={errors.phone?.message as string | undefined}
        >
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder={registrationContactPlaceholders.phone}
            className={formControlClass}
            {...phoneField}
          />
        </FormField>

        <FormField
          label="Email"
          htmlFor="email"
          required
          error={errors.email?.message as string | undefined}
        >
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder={registrationContactPlaceholders.email}
            className={formControlClass}
            {...form.register("email")}
          />
        </FormField>
      </div>

      <FormField
        label="Street address"
        htmlFor="address"
        hint="Office, shelter, or pickup point"
        required
        error={errors.address?.message as string | undefined}
      >
        <textarea
          id="address"
          rows={3}
          placeholder="Example: Unit 3, Linking Road, Bandra West"
          className={formControlClass}
          {...form.register("address")}
        />
      </FormField>

      <FormField
        label="City"
        htmlFor="city"
        required
        error={errors.city?.message as string | undefined}
      >
        <input
          id="city"
          autoComplete="address-level2"
          placeholder="Example: Bengaluru"
          className={formControlClass}
          {...form.register("city")}
        />
      </FormField>

      <FormField
        label="Pincode"
        htmlFor="pincode"
        required
        error={errors.pincode?.message as string | undefined}
      >
        <input
          id="pincode"
          autoComplete="postal-code"
          placeholder="Example: 560001"
          className={formControlClass}
          {...pincodeField}
        />
      </FormField>

      <AnimalTypePicker
        control={form.control}
        trigger={form.trigger}
        name="animal_types"
        label="Animals you handle"
        hint="Select every species your organisation responds to."
        error={errors.animal_types?.message as string | undefined}
      />

      <FormField
        label="Brief description"
        htmlFor="description"
        optional
        error={errors.description?.message as string | undefined}
      >
        <textarea
          id="description"
          rows={4}
          maxLength={200}
          placeholder="Coverage area, hours, or how you help…"
          className={formControlClass}
          {...form.register("description")}
        />
      </FormField>

      {errors.root?.message ? (
        <p className="form-error" role="alert">
          {String(errors.root.message)}
        </p>
      ) : null}

      <FormActions
        submitLabel="Submit registration"
        submittingLabel="Submitting…"
        isSubmitting={form.formState.isSubmitting}
      />
    </form>
  );
}
