import { NextResponse } from "next/server";
import { geocodeIndia, registrationGeocodeQuery } from "@/lib/geocoding";
import { vetBodySchema } from "@/lib/schemas";
import { createSupabaseServerClient } from "@/lib/supabase/server-client";

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = vetBodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", issues: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const payload = parsed.data;

    const geo = await geocodeIndia(
      registrationGeocodeQuery({
        pincode: payload.pincode,
        city: payload.city,
      }),
    );
    if (!geo) {
      return NextResponse.json(
        {
          error: "Could not find that location. Check your city and pincode.",
        },
        { status: 400 },
      );
    }

    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase
      .from("vets")
      .insert({
        full_name: payload.full_name,
        clinic_name: payload.clinic_name,
        phone: payload.phone,
        email: payload.email,
        address: payload.address,
        city: payload.city,
        pincode: payload.pincode,
        latitude: geo.lat,
        longitude: geo.lon,
        animal_types: payload.animal_types,
        availability_note: payload.availability_note?.trim()
          ? payload.availability_note.trim()
          : null,
      })
      .select("id")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ id: data.id });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unexpected error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
