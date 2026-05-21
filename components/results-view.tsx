"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { AnimalType } from "@/lib/animal-types";
import { ANIMAL_TYPE_LABELS } from "@/lib/animal-types";
import { formatIndianPhoneForDisplay } from "@/lib/phone";
import type { ResultsMapMarker } from "@/components/results-map";

const ResultsMap = dynamic(() => import("@/components/results-map"), {
  ssr: false,
  loading: MapSkeleton,
});

function MapSkeleton() {
  return (
    <div className="flex h-[320px] w-full items-center justify-center rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] text-sm text-[color:var(--muted)] md:h-[420px]">
      Loading map…
    </div>
  );
}

type VetApi = {
  id: string;
  full_name: string;
  clinic_name: string;
  phone: string;
  address?: string | null;
  city: string;
  pincode: string;
  distance_km: number;
  latitude: number;
  longitude: number;
  animal_types: string[];
  availability_note: string | null;
};

type OrgApi = {
  id: string;
  org_name: string;
  phone: string;
  email: string;
  address?: string | null;
  city: string;
  pincode: string;
  distance_km: number;
  latitude: number;
  longitude: number;
  animal_types: string[];
  description: string | null;
};

function ListedAddress({
  address,
  city,
  pincode,
}: {
  address?: string | null;
  city: string;
  pincode: string;
}) {
  const street = address?.trim();
  return (
    <div className="mt-2 text-sm text-[color:var(--muted)]">
      <span className="font-semibold text-[color:var(--text)]">Address: </span>
      {street ? (
        <>
          {street}
          <br />
        </>
      ) : null}
      {city} — {pincode}
    </div>
  );
}

function formatAnimalTypes(types: string[]) {
  return types
    .map((t) => ANIMAL_TYPE_LABELS[t as AnimalType] ?? t)
    .join(", ");
}

export function ResultsView(props: { lat: number; lng: number }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [payload, setPayload] = useState<{
    vets: VetApi[];
    orgs: OrgApi[];
    noNearbyWithin50Km: boolean;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      setLoading(true);
      setError(null);

      try {
        const url = `/api/results?lat=${encodeURIComponent(String(props.lat))}&lng=${encodeURIComponent(String(props.lng))}`;
        const res = await fetch(url);
        const json = (await res.json()) as {
          error?: string;
          vets?: VetApi[];
          orgs?: OrgApi[];
          noNearbyWithin50Km?: boolean;
        };

        if (!res.ok) {
          throw new Error(json.error ?? "Could not load results.");
        }

        if (cancelled) return;

        setPayload({
          vets: json.vets ?? [],
          orgs: json.orgs ?? [],
          noNearbyWithin50Km: Boolean(json.noNearbyWithin50Km),
        });
      } catch (e) {
        if (cancelled) return;
        setError(e instanceof Error ? e.message : "Could not load results.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    run();

    return () => {
      cancelled = true;
    };
  }, [props.lat, props.lng]);

  const markers = useMemo(() => {
    if (!payload) return [];

    const base: ResultsMapMarker[] = [
      {
        kind: "origin",
        label: "Your reported location",
        subtitle: "Based on what you submitted",
        latitude: props.lat,
        longitude: props.lng,
      },
    ];

    for (const v of payload.vets) {
      base.push({
        kind: "vet",
        label: v.full_name,
        subtitle: v.clinic_name,
        latitude: v.latitude,
        longitude: v.longitude,
        distanceKm: v.distance_km,
      });
    }

    for (const o of payload.orgs) {
      base.push({
        kind: "org",
        label: o.org_name,
        subtitle: formatAnimalTypes(o.animal_types),
        latitude: o.latitude,
        longitude: o.longitude,
        distanceKm: o.distance_km,
      });
    }

    return base;
  }, [payload, props.lat, props.lng]);

  return (
    <div className="space-y-8">
      {payload?.noNearbyWithin50Km ? (
        <div
          role="status"
          className="rounded-xl border border-[color:var(--accent)] bg-[color:var(--accent-soft)] px-4 py-3 text-sm text-[color:var(--text)]"
        >
          We could not find helpers within 50 km of your location. Showing the nearest listings sorted by distance—please call ahead if they are far away.
        </div>
      ) : null}

      <ResultsMap originLat={props.lat} originLng={props.lng} markers={markers} />

      {loading ? (
        <p className="text-sm text-[color:var(--muted)]">Loading nearby helpers…</p>
      ) : null}

      {error ? (
        <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-950">
          {error}{" "}
          <Link className="font-semibold underline" href="/report">
            Try again
          </Link>
          .
        </div>
      ) : null}

      {!loading && !error && payload ? (
        <div className="grid gap-10 lg:grid-cols-2">
          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-[color:var(--text)]">
              Nearby vets
            </h2>

            {payload.vets.length === 0 ? (
              <p className="text-sm text-[color:var(--muted)]">
                No vets are listed yet.
              </p>
            ) : (
              <ul className="space-y-4">
                {payload.vets.map((v) => (
                  <li
                    key={v.id}
                    className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 shadow-sm"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="font-semibold text-[color:var(--text)]">{v.full_name}</div>
                      <div className="text-sm font-semibold text-[color:var(--muted)]">
                        {v.distance_km.toFixed(1)} km
                      </div>
                    </div>
                    <div className="mt-1 text-sm text-[color:var(--muted)]">{v.clinic_name}</div>
                    <ListedAddress address={v.address} city={v.city} pincode={v.pincode} />
                    <div className="mt-3 text-sm text-[color:var(--text)]">
                      Phone:{" "}
                      <a className="font-semibold underline" href={`tel:${v.phone}`}>
                        {formatIndianPhoneForDisplay(v.phone)}
                      </a>
                    </div>
                    <div className="mt-2 text-sm text-[color:var(--muted)]">
                      Animals (informational): {formatAnimalTypes(v.animal_types)}
                    </div>
                    {v.availability_note ? (
                      <div className="mt-2 text-sm text-[color:var(--muted)]">
                        Availability: {v.availability_note}
                      </div>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-[color:var(--text)]">
              Nearby rescue organisations
            </h2>

            {payload.orgs.length === 0 ? (
              <p className="text-sm text-[color:var(--muted)]">
                No rescue organisations are listed yet.
              </p>
            ) : (
              <ul className="space-y-4">
                {payload.orgs.map((o) => (
                  <li
                    key={o.id}
                    className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 shadow-sm"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="font-semibold text-[color:var(--text)]">{o.org_name}</div>
                      <div className="text-sm font-semibold text-[color:var(--muted)]">
                        {o.distance_km.toFixed(1)} km
                      </div>
                    </div>
                    <ListedAddress address={o.address} city={o.city} pincode={o.pincode} />
                    <div className="mt-3 text-sm text-[color:var(--text)]">
                      Phone:{" "}
                      <a className="font-semibold underline" href={`tel:${o.phone}`}>
                        {formatIndianPhoneForDisplay(o.phone)}
                      </a>
                    </div>
                    <div className="mt-2 text-sm text-[color:var(--muted)]">
                      Animals handled (informational): {formatAnimalTypes(o.animal_types)}
                    </div>
                    {o.description ? (
                      <div className="mt-2 text-sm text-[color:var(--muted)]">{o.description}</div>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-3">
        <Link
          href="/report"
          className="btn-primary"
        >
          Adjust details and search again
        </Link>
        <Link
          href="/"
          className="btn-secondary"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
