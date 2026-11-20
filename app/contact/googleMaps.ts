/// <reference types="google.maps" />

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
const CALLBACK = "__janasagarMapsReady";

let loading: Promise<void> | undefined;

/** Loads the Maps JavaScript API once per page; later calls reuse the same promise. */
export function loadGoogleMaps(): Promise<void> {
  if (typeof window === "undefined") return Promise.reject(new Error("no window"));
  if (typeof window.google?.maps?.importLibrary === "function") return Promise.resolve();
  if (loading) return loading;
  if (!API_KEY) return Promise.reject(new Error("NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is not set"));

  loading = new Promise<void>((resolve, reject) => {
    const w = window as unknown as Record<string, unknown>;
    w[CALLBACK] = () => resolve();

    const params = new URLSearchParams({
      key: API_KEY,
      v: "weekly",
      loading: "async",
      language: "ne",
      region: "NP",
      callback: CALLBACK,
    });
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?${params}`;
    script.async = true;
    script.onerror = () => {
      loading = undefined;
      script.remove();
      reject(new Error("Google Maps failed to load"));
    };
    document.head.append(script);
  });
  return loading;
}
