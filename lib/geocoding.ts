const NOMINATIM_SEARCH = "https://nominatim.openstreetmap.org/search";
const NOMINATIM_REVERSE = "https://nominatim.openstreetmap.org/reverse";

function nominatimUserAgent(): string {
  const site = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const origin = site && site.length > 0 ? site : "http://localhost:3000";
  return `PawsOnCall-MVP/1.0 (portfolio demo; ${origin})`;
}

/** Nominatim query for vet/org registration (pincode + city is more reliable in India). */
export function registrationGeocodeQuery(parts: { pincode: string; city: string }): string {
  return `${parts.pincode}, ${parts.city}, India`;
}

export async function geocodeIndia(query: string): Promise<{
  lat: number;
  lon: number;
  displayName: string;
} | null> {
  const params = new URLSearchParams({
    format: "json",
    limit: "1",
    countrycodes: "in",
    q: query,
  });

  const res = await fetch(`${NOMINATIM_SEARCH}?${params.toString()}`, {
    headers: {
      "User-Agent": nominatimUserAgent(),
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!res.ok) return null;
  const data = (await res.json()) as Array<{
    lat: string;
    lon: string;
    display_name: string;
  }>;

  const first = data[0];
  if (!first) return null;

  const lat = Number(first.lat);
  const lon = Number(first.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;

  return { lat, lon, displayName: first.display_name };
}

export async function reverseGeocode(lat: number, lon: number): Promise<{
  displayName: string;
} | null> {
  const params = new URLSearchParams({
    format: "json",
    lat: String(lat),
    lon: String(lon),
  });

  const res = await fetch(`${NOMINATIM_REVERSE}?${params.toString()}`, {
    headers: {
      "User-Agent": nominatimUserAgent(),
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!res.ok) return null;
  const data = (await res.json()) as { display_name?: string };
  if (!data.display_name) return null;
  return { displayName: data.display_name };
}
