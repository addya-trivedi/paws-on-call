"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import {
  ANIMAL_TYPE_LABELS,
  ANIMAL_TYPE_VALUES,
  type AnimalType,
} from "@/lib/animal-types";
import { requestUserLocationWithPermissionHint } from "@/lib/geolocation-client";
import { reportBodySchema } from "@/lib/schemas";
import {
  FormActions,
  FormField,
  FormSection,
  formControlClass,
  inlineValidationFormOptions,
  INDIAN_PINCODE_DIGITS,
  useDigitsField,
} from "@/components/ui/form-fields";

type ReportFormValues = {
  animal_type: AnimalType | "";
  description?: string;
  city?: string;
  pincode?: string;
  latitude?: number;
  longitude?: number;
};

export function ReportForm() {
  const router = useRouter();
  const [geoStatus, setGeoStatus] = useState<string | null>(null);
  const [geoLoading, setGeoLoading] = useState(false);

  const resolver = useMemo(
    () => zodResolver(reportBodySchema) as Resolver<ReportFormValues>,
    [],
  );

  const form = useForm<ReportFormValues>({
    ...inlineValidationFormOptions,
    resolver,
    defaultValues: {
      animal_type: "",
      description: "",
      city: "",
      pincode: "",
      latitude: undefined,
      longitude: undefined,
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setGeoStatus(null);

    const res = await fetch("/api/reports", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        animal_type: values.animal_type,
        description: values.description?.trim() ? values.description.trim() : undefined,
        city: values.city?.trim() ? values.city.trim() : undefined,
        pincode: values.pincode?.trim() ? values.pincode.trim() : undefined,
        latitude: values.latitude,
        longitude: values.longitude,
      }),
    });

    const payload = (await res.json()) as {
      error?: string;
      latitude?: number;
      longitude?: number;
    };

    if (!res.ok) {
      form.setError("root", {
        message: payload.error ?? "Something went wrong. Please try again.",
      });
      return;
    }

    if (
      typeof payload.latitude !== "number" ||
      typeof payload.longitude !== "number"
    ) {
      form.setError("root", {
        message: "Unexpected server response. Please try again.",
      });
      return;
    }

    router.push(
      `/results?lat=${encodeURIComponent(String(payload.latitude))}&lng=${encodeURIComponent(String(payload.longitude))}`,
    );
  });

  const requestGeo = async () => {
    setGeoStatus(null);
    setGeoLoading(true);
    try {
      const result = await requestUserLocationWithPermissionHint();
      if (!result.ok) {
        setGeoStatus(result.message);
        return;
      }
      form.setValue("latitude", result.latitude, { shouldValidate: true });
      form.setValue("longitude", result.longitude, { shouldValidate: true });
      setGeoStatus("Location captured. You can still add city or pincode if needed.");
    } finally {
      setGeoLoading(false);
    }
  };

  const clearGeo = () => {
    form.setValue("latitude", undefined, { shouldValidate: true });
    form.setValue("longitude", undefined, { shouldValidate: true });
    setGeoStatus(null);
  };

  const errors = form.formState.errors;
  const pincodeField = useDigitsField(form, "pincode", INDIAN_PINCODE_DIGITS);

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <noscript>
        <p className="form-hint rounded-xl border border-[color:var(--border)] bg-[color:var(--background)] p-3">
          This form works best with JavaScript enabled so we can validate your details and fetch
          nearby helpers.
        </p>
      </noscript>

      <FormField
        label="Animal type"
        htmlFor="animal_type"
        required
        error={errors.animal_type?.message as string | undefined}
      >
        <select
          id="animal_type"
          className={formControlClass}
          {...form.register("animal_type", {
            onChange: () => void form.trigger("animal_type"),
          })}
        >
          <option value="">Select…</option>
          {ANIMAL_TYPE_VALUES.map((value) => (
            <option key={value} value={value}>
              {ANIMAL_TYPE_LABELS[value]}
            </option>
          ))}
        </select>
      </FormField>

      <FormField
        label="Brief description"
        htmlFor="description"
        optional
        error={errors.description?.message as string | undefined}
      >
        <textarea
          id="description"
          rows={4}
          placeholder="Example: injured dog near the metro gate, bleeding paw…"
          className={formControlClass}
          {...form.register("description")}
        />
      </FormField>

      <FormSection
        title="Detect location"
        hint="Use Chrome or Safari at localhost:3000. If no prompt appears, location may already be blocked—see the message below after you click."
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            className="btn-accent"
            disabled={geoLoading}
            onClick={() => void requestGeo()}
          >
            {geoLoading ? "Detecting…" : "Use my location"}
          </button>
          <button type="button" className="btn-secondary" onClick={clearGeo}>
            Clear detected location
          </button>
        </div>
        {geoStatus ? <p className="form-hint">{geoStatus}</p> : null}
      </FormSection>

      <FormField
        label="City"
        htmlFor="city"
        hint="Required if you did not use location detection"
        error={errors.city?.message as string | undefined}
      >
        <input
          id="city"
          autoComplete="address-level2"
          placeholder="Example: Pune"
          className={formControlClass}
          {...form.register("city")}
        />
      </FormField>

      <FormField
        label="Pincode"
        htmlFor="pincode"
        optional
        error={errors.pincode?.message as string | undefined}
      >
        <input
          id="pincode"
          autoComplete="postal-code"
          placeholder="Example: 411001"
          className={formControlClass}
          {...pincodeField}
        />
      </FormField>

      {errors.root?.message ? (
        <p className="form-error" role="alert">
          {String(errors.root.message)}
        </p>
      ) : null}

      <FormActions
        submitLabel="See nearby helpers"
        submittingLabel="Finding helpers…"
        isSubmitting={form.formState.isSubmitting}
      />
    </form>
  );
}
