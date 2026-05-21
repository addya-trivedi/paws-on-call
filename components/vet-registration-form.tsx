"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import type { AnimalType } from "@/lib/animal-types";
import { vetBodySchema } from "@/lib/schemas";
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

type VetFormValues = {
  full_name: string;
  clinic_name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  animal_types: AnimalType[];
  availability_note?: string;
};

export function VetRegistrationForm() {
  const router = useRouter();
  const resolver = useMemo(() => zodResolver(vetBodySchema), []);

  const form = useForm<VetFormValues>({
    ...inlineValidationFormOptions,
    resolver,
    defaultValues: {
      full_name: "",
      clinic_name: "",
      phone: "",
      email: "",
      address: "",
      city: "",
      pincode: "",
      animal_types: [],
      availability_note: "",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    const res = await fetch("/api/vets", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...values,
        availability_note: values.availability_note?.trim()
          ? values.availability_note.trim()
          : undefined,
      }),
    });

    const payload = (await res.json()) as { error?: string; id?: string };

    if (!res.ok || !payload.id) {
      form.setError("root", {
        message: payload.error ?? "Something went wrong. Please try again.",
      });
      return;
    }

    router.push(`/confirm?kind=vet&ref=${encodeURIComponent(payload.id)}`);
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
        label="Full name"
        htmlFor="full_name"
        required
        error={errors.full_name?.message as string | undefined}
      >
        <input id="full_name" className={formControlClass} {...form.register("full_name")} />
      </FormField>

      <FormField
        label="Clinic / hospital name"
        htmlFor="clinic_name"
        required
        error={errors.clinic_name?.message as string | undefined}
      >
        <input id="clinic_name" className={formControlClass} {...form.register("clinic_name")} />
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
        hint="Building, street, area, or landmark"
        required
        error={errors.address?.message as string | undefined}
      >
        <textarea
          id="address"
          rows={3}
          placeholder="Example: 12 MG Road, Koramangala 4th Block"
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
          placeholder="Example: Mumbai"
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
          placeholder="Example: 400001"
          className={formControlClass}
          {...pincodeField}
        />
      </FormField>

      <AnimalTypePicker
        control={form.control}
        trigger={form.trigger}
        name="animal_types"
        label="Animals you treat"
        hint="Select every species you can assist with."
        error={errors.animal_types?.message as string | undefined}
      />

      <FormField
        label="Availability note"
        htmlFor="availability_note"
        optional
        error={errors.availability_note?.message as string | undefined}
      >
        <textarea
          id="availability_note"
          rows={3}
          placeholder="Example: weekday evenings only…"
          className={formControlClass}
          {...form.register("availability_note")}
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
