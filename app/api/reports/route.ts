import { NextResponse } from "next/server";
import { geocodeIndia, reverseGeocode } from "@/lib/geocoding";
import { reportBodySchema } from "@/lib/schemas";
import { createSupabaseServerClient } from "@/lib/supabase/server-client";

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = reportBodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", issues: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const { animal_type, description, latitude, longitude, city, pincode } =
      parsed.data;

    let lat = latitude;
    let lng = longitude;
    let resolvedCity = city?.trim() ?? "";

    const hasCoords =
      typeof lat === "number" &&
      typeof lng === "number" &&
      Number.isFinite(lat) &&
      Number.isFinite(lng);

    if (hasCoords) {
      if (!resolvedCity) {
        const rev = await reverseGeocode(lat!, lng!);
        resolvedCity = rev?.displayName ?? "Unknown location";
      }
    } else {
      const pin = pincode?.trim();
      const query =
        pin && pin.length === 6 ? `${pin}, India` : `${resolvedCity}, India`;

      const geo = await geocodeIndia(query);
      if (!geo) {
        return NextResponse.json(
          {
            error:
              "Could not find that location. Check your city, or add a pincode for better accuracy.",
          },
          { status: 400 },
        );
      }

      lat = geo.lat;
      lng = geo.lon;
      resolvedCity = resolvedCity || geo.displayName;
    }

    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase
      .from("reports")
      .insert({
        animal_type,
        description: description?.trim() ? description.trim() : null,
        latitude: lat,
        longitude: lng,
        city: resolvedCity,
        pincode: pincode?.trim() ? pincode.trim() : null,
      })
      .select("id")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      id: data.id,
      latitude: lat,
      longitude: lng,
      city: resolvedCity,
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unexpected error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
