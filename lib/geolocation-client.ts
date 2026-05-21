export type UserLocationResult =
  | { ok: true; latitude: number; longitude: number }
  | { ok: false; message: string };

/** Best-effort read of the browser geolocation permission (not supported everywhere). */
export async function readGeoPermissionState(): Promise<
  PermissionState | "unsupported"
> {
  if (typeof navigator === "undefined" || !navigator.permissions?.query) {
    return "unsupported";
  }
  try {
    const status = await navigator.permissions.query({ name: "geolocation" });
    return status.state;
  } catch {
    return "unsupported";
  }
}

function messageForGeoError(code: number): string {
  switch (code) {
    case 1:
      return (
        "Location is blocked for this site, so the browser will not show a prompt. " +
        "Open site settings (lock or tune icon in the address bar) → Location → Allow, " +
        "then click “Use my location” again. Or enter your city below."
      );
    case 2:
      return (
        "Location could not be determined (GPS/Wi‑Fi unavailable). " +
        "Please enter your city (pincode optional)."
      );
    case 3:
      return (
        "Location timed out. Try again near a window, or enter your city (pincode optional)."
      );
    default:
      return "Location is unavailable. Please enter your city (pincode optional).";
  }
}

export function requestUserLocation(): Promise<UserLocationResult> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve({
        ok: false,
        message: "Location detection only works in the browser. Please enter your city.",
      });
      return;
    }

    if (!window.isSecureContext) {
      resolve({
        ok: false,
        message:
          "Location needs a secure page (HTTPS or localhost). " +
          "Open http://localhost:3000 in Chrome or Safari—not a preview panel that blocks location.",
      });
      return;
    }

    if (!("geolocation" in navigator)) {
      resolve({
        ok: false,
        message:
          "Your browser cannot detect location automatically. Please enter your city (pincode optional).",
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({
          ok: true,
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
      },
      (err) => {
        resolve({ ok: false, message: messageForGeoError(err.code) });
      },
      // Wi‑Fi/IP location works better on desktop than high-accuracy GPS.
      { enableHighAccuracy: false, timeout: 20_000, maximumAge: 60_000 },
    );
  });
}

export async function requestUserLocationWithPermissionHint(): Promise<UserLocationResult> {
  const permission = await readGeoPermissionState();

  if (permission === "denied") {
    return {
      ok: false,
      message:
        "Location is already blocked for this site—the browser will not ask again until you change it. " +
        "In the address bar: site settings (lock/tune icon) → Location → Allow (or “Ask”), then try again. " +
        "On Mac, also check System Settings → Privacy & Security → Location Services for your browser. " +
        "Or enter your city below.",
    };
  }

  return requestUserLocation();
}
