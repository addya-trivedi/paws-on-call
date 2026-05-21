import { NextResponse } from "next/server";
import { geocodeIndia, registrationGeocodeQuery } from "@/lib/geocoding";
import { orgBodySchema } from "@/lib/schemas";
import { createSupabaseServerClient } from "@/lib/supabase/server-client";

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = orgBodySchema.safeParse(json);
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
      .from("orgs")
      .insert({
        org_name: payload.org_name,
        contact_person: payload.contact_person,
        phone: payload.phone,
        email: payload.email,
        address: payload.address,
        city: payload.city,
        pincode: payload.pincode,
        latitude: geo.lat,
        longitude: geo.lon,
        animal_types: payload.animal_types,
        description: payload.description?.trim() ? payload.description.trim() : null,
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
