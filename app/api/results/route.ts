import { NextResponse } from "next/server";
import { haversineKm } from "@/lib/haversine";
import { resultsQuerySchema } from "@/lib/schemas";
import { createSupabaseServerClient } from "@/lib/supabase/server-client";

type VetRow = {
  id: string;
  full_name: string;
  clinic_name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  latitude: number;
  longitude: number;
  animal_types: string[];
  availability_note: string | null;
};

type OrgRow = {
  id: string;
  org_name: string;
  contact_person: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  latitude: number;
  longitude: number;
  animal_types: string[];
  description: string | null;
};

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const latRaw = url.searchParams.get("lat");
    const lngRaw = url.searchParams.get("lng") ?? url.searchParams.get("Ing");

    const parsed = resultsQuerySchema.safeParse({ lat: latRaw, lng: lngRaw });
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Missing or invalid lat/lng query params." },
        { status: 400 },
      );
    }

    const { lat, lng } = parsed.data;

    const supabase = createSupabaseServerClient();

    const [{ data: vets, error: vetsError }, { data: orgs, error: orgsError }] =
      await Promise.all([
        supabase.from("vets").select("*"),
        supabase.from("orgs").select("*"),
      ]);

    if (vetsError) {
      return NextResponse.json({ error: vetsError.message }, { status: 500 });
    }
    if (orgsError) {
      return NextResponse.json({ error: orgsError.message }, { status: 500 });
    }

    const vetsWithDistance = (vets ?? []).map((v) => ({
      ...(v as VetRow),
      distance_km: haversineKm(lat, lng, v.latitude, v.longitude),
    }));

    const orgsWithDistance = (orgs ?? []).map((o) => ({
      ...(o as OrgRow),
      distance_km: haversineKm(lat, lng, o.latitude, o.longitude),
    }));

    vetsWithDistance.sort((a, b) => a.distance_km - b.distance_km);
    orgsWithDistance.sort((a, b) => a.distance_km - b.distance_km);

    const nearestVetKm = vetsWithDistance[0]?.distance_km;
    const nearestOrgKm = orgsWithDistance[0]?.distance_km;

    const finiteNearestDistances = [nearestVetKm, nearestOrgKm].filter(
      (v): v is number => typeof v === "number" && Number.isFinite(v),
    );

    const closestKm =
      finiteNearestDistances.length > 0
        ? Math.min(...finiteNearestDistances)
        : null;

    const hasHelpers =
      vetsWithDistance.length > 0 || orgsWithDistance.length > 0;

    const noNearbyWithin50Km =
      hasHelpers && typeof closestKm === "number" && closestKm > 50;

    return NextResponse.json({
      vets: vetsWithDistance.slice(0, 10),
      orgs: orgsWithDistance.slice(0, 10),
      noNearbyWithin50Km,
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unexpected error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
