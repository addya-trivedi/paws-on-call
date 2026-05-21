"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";

export type ResultsMapMarker =
  | {
      kind: "origin";
      label: string;
      subtitle?: string;
      latitude: number;
      longitude: number;
    }
  | {
      kind: "vet";
      label: string;
      subtitle: string;
      latitude: number;
      longitude: number;
      distanceKm: number;
    }
  | {
      kind: "org";
      label: string;
      subtitle: string;
      latitude: number;
      longitude: number;
      distanceKm: number;
    };

export function ResultsMap(props: {
  originLat: number;
  originLng: number;
  markers: ResultsMapMarker[];
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)]">
      <MapContainer
        key={`${props.originLat}:${props.originLng}`}
        center={[props.originLat, props.originLng]}
        zoom={10}
        scrollWheelZoom={false}
        className="h-[320px] w-full md:h-[420px]"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {props.markers.map((m, idx) => {
          const center: [number, number] = [m.latitude, m.longitude];

          const palette =
            m.kind === "origin"
              ? { color: "#8f2f22", fillColor: "#c45c3e" }
              : m.kind === "vet"
                ? { color: "#1f4f82", fillColor: "#2f6fb4" }
                : { color: "#1f6b47", fillColor: "#2f9d6b" };

          const radius = m.kind === "origin" ? 10 : 8;

          return (
            <CircleMarker
              key={`${m.kind}-${idx}-${m.latitude}-${m.longitude}`}
              center={center}
              radius={radius}
              pathOptions={{
                color: palette.color,
                fillColor: palette.fillColor,
                fillOpacity: 0.85,
                weight: 2,
              }}
            >
              <Popup>
                <div className="space-y-1">
                  <div className="font-semibold">{m.label}</div>
                  <div className="text-sm text-neutral-700">{m.subtitle}</div>
                  {"distanceKm" in m ? (
                    <div className="text-sm text-neutral-700">
                      About {m.distanceKm.toFixed(1)} km away
                    </div>
                  ) : null}
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </div>
  );
}

export default ResultsMap;
