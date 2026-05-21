import { z } from "zod";
import { ANIMAL_TYPE_VALUES } from "@/lib/animal-types";

const animalEnum = z.enum(ANIMAL_TYPE_VALUES);

const indianPhone = z
  .string()
  .trim()
  .regex(/^\d{10}$/, "Enter a 10-digit phone number");

const indianPincode = z
  .string()
  .trim()
  .regex(/^[1-9]\d{5}$/, "Enter a valid 6-digit Indian pincode");

const registrationEmail = z
  .string()
  .trim()
  .min(1, "Enter your email address")
  .email("Enter a valid email address");

/** Street/building address plus city & pincode for vet/org registration. */
const registrationLocationFields = {
  address: z
    .string()
    .trim()
    .min(5, "Enter your street address (building, area, landmark)")
    .max(300, "Address must be 300 characters or fewer"),
  city: z.string().trim().min(2, "Enter your city").max(120),
  pincode: indianPincode,
};

export const reportBodySchema = z
  .object({
    animal_type: z.preprocess((v) => {
      if (v === "" || v === null || typeof v === "undefined") return undefined;
      return v;
    }, animalEnum),
    description: z.preprocess((v) => {
      if (typeof v !== "string") return undefined;
      const t = v.trim();
      return t.length === 0 ? undefined : t;
    }, z.string().max(300, "Description must be 300 characters or fewer").optional()),
    latitude: z.number().finite().optional(),
    longitude: z.number().finite().optional(),
    city: z.preprocess((v) => {
      if (typeof v !== "string") return undefined;
      const t = v.trim();
      return t.length === 0 ? undefined : t;
    }, z.string().max(120).optional()),
    pincode: z.preprocess((v) => {
      if (typeof v !== "string") return undefined;
      const t = v.trim();
      return t.length === 0 ? undefined : t;
    }, indianPincode.optional()),
  })
  .superRefine((data, ctx) => {
    const hasCoords =
      typeof data.latitude === "number" && typeof data.longitude === "number";

    if (!hasCoords) {
      const city = data.city?.trim() ?? "";
      if (city.length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message:
            "Enter your city, or use location detection. Pincode is optional but helps accuracy.",
          path: ["city"],
        });
      }
    }
  });

export const vetBodySchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, "Enter your full name (at least 2 characters)")
    .max(120, "Name must be 120 characters or fewer"),
  clinic_name: z
    .string()
    .trim()
    .min(2, "Enter your clinic or hospital name")
    .max(160, "Clinic name must be 160 characters or fewer"),
  phone: indianPhone,
  email: registrationEmail,
  ...registrationLocationFields,
  animal_types: z.array(animalEnum).min(1, "Pick at least one animal type"),
  availability_note: z
    .string()
    .max(200, "Availability note must be 200 characters or fewer")
    .optional(),
});

export const orgBodySchema = z.object({
  org_name: z
    .string()
    .trim()
    .min(2, "Enter your organisation name")
    .max(160, "Organisation name must be 160 characters or fewer"),
  contact_person: z
    .string()
    .trim()
    .min(2, "Enter the contact person's name")
    .max(120, "Name must be 120 characters or fewer"),
  phone: indianPhone,
  email: registrationEmail,
  ...registrationLocationFields,
  animal_types: z.array(animalEnum).min(1, "Pick at least one animal type"),
  description: z
    .string()
    .max(200, "Description must be 200 characters or fewer")
    .optional(),
});

export const resultsQuerySchema = z.object({
  lat: z.coerce.number().finite(),
  lng: z.coerce.number().finite(),
});
