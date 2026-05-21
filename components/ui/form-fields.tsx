import Link from "next/link";
import type { ChangeEvent, ReactNode } from "react";
import type {
  Control,
  FieldValues,
  Path,
  UseFormReturn,
  UseFormTrigger,
} from "react-hook-form";
import { Controller } from "react-hook-form";
import {
  ANIMAL_TYPE_LABELS,
  ANIMAL_TYPE_VALUES,
  type AnimalType,
} from "@/lib/animal-types";

export function FormField({
  label,
  htmlFor,
  hint,
  required,
  optional,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="form-field">
      <label className="form-label" htmlFor={htmlFor}>
        {label}
        {required ? (
          <span className="ml-1 font-normal text-[color:var(--danger)]">*</span>
        ) : null}
        {optional ? (
          <span className="ml-1 font-normal text-[color:var(--muted)]">(optional)</span>
        ) : null}
      </label>
      {hint ? <p className="form-hint">{hint}</p> : null}
      {children}
      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function FormSection({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <section className="form-section" aria-labelledby={title.replace(/\s+/g, "-").toLowerCase()}>
      <h3 className="form-section-title" id={title.replace(/\s+/g, "-").toLowerCase()}>
        {title}
      </h3>
      {hint ? <p className="form-hint">{hint}</p> : null}
      {children}
    </section>
  );
}

export const formControlClass = "form-control";

/** Show field errors after blur, then update as the user edits. */
export const inlineValidationFormOptions = {
  mode: "onTouched" as const,
  reValidateMode: "onChange" as const,
};

export const INDIAN_PHONE_DIGITS = 10;
export const INDIAN_PINCODE_DIGITS = 6;

function digitsOnly(value: string, maxLength: number): string {
  return value.replace(/\D/g, "").slice(0, maxLength);
}

/** Controlled numeric input (phone / pincode) with inline Zod validation. */
export function useDigitsField<T extends FieldValues>(
  form: UseFormReturn<T>,
  name: Path<T>,
  maxLength: number,
) {
  const raw = form.watch(name);
  const value = typeof raw === "string" ? raw : "";

  return {
    value,
    maxLength,
    inputMode: "numeric" as const,
    onChange: (event: ChangeEvent<HTMLInputElement>) => {
      const next = digitsOnly(event.target.value, maxLength);
      form.setValue(name, next as never, { shouldValidate: true, shouldDirty: true });
    },
    onBlur: () => void form.trigger(name),
  };
}

/** Shared placeholders for vet/org registration contact fields. */
export const registrationContactPlaceholders = {
  phone: "10-digit mobile number",
  email: "e.g. name@email.com",
} as const;

export function AnimalTypePicker<T extends FieldValues>({
  control,
  name,
  trigger,
  error,
  label = "Animals",
  hint = "Select every type you can help with.",
}: {
  control: Control<T>;
  name: Path<T>;
  trigger?: UseFormTrigger<T>;
  error?: string;
  label?: string;
  hint?: string;
}) {
  return (
    <FormField
      label={label}
      htmlFor="animal-types"
      hint={hint}
      required
      error={error}
    >
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <div className="grid gap-2 sm:grid-cols-2" role="group" aria-label="Animal types">
            {ANIMAL_TYPE_VALUES.map((value) => {
              const checked = (field.value as AnimalType[]).includes(value);
              return (
                <label key={value} className="form-choice">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => {
                      const next = new Set(field.value as AnimalType[]);
                      if (e.target.checked) next.add(value);
                      else next.delete(value);
                      field.onChange(Array.from(next) as AnimalType[]);
                      void trigger?.(name);
                    }}
                    onBlur={field.onBlur}
                  />
                  <span className="leading-snug text-[color:var(--text)]">
                    {ANIMAL_TYPE_LABELS[value]}
                  </span>
                </label>
              );
            })}
          </div>
        )}
      />
    </FormField>
  );
}

export function FormActions({
  submitLabel,
  submittingLabel,
  isSubmitting,
  cancelHref = "/",
}: {
  submitLabel: string;
  submittingLabel: string;
  isSubmitting: boolean;
  cancelHref?: string;
}) {
  return (
    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
      <button type="submit" disabled={isSubmitting} className="btn-primary">
        {isSubmitting ? submittingLabel : submitLabel}
      </button>
      <Link href={cancelHref} className="btn-secondary text-center">
        Cancel
      </Link>
    </div>
  );
}
