"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { loadGoogleMaps } from "./googleMaps";

const MAP_ID = process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID || "DEMO_MAP_ID";
const LAT = 27.72118975700246;
const LNG = 85.30831378010532;
const NAME = "जनसागर बचत तथा ऋण सहकारी संस्था लि.";

// Street View preview, shown in the same box as the map.
const previewSrc =
  "https://www.google.com/maps/embed?pb=!4v1794978631627!6m8!1m7!1sjbbFeXzY4KPmwYCejv59kQ!2m2!1d27.72088032033024!2d85.30853089459167!3f45.36831044189867!4f11.778524041034814!5f1.2724991613448184";

const CLOSE_MS = 400;

const PIN_SVG = `<svg class="office-map__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C6.5 0 2 4.4 2 9.9 2 17.4 12 24 12 24s10-6.6 10-14.1C22 4.4 17.5 0 12 0Z" fill="#e11d2e" stroke="#fff" stroke-width="1.2"/><circle cx="12" cy="9.8" r="3.6" fill="#fff"/></svg>`;

export function OfficeMap() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const mapEl = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const showRef = useRef<() => void>(() => {});
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const show = useCallback(() => {
    clearTimeout(timer.current);
    setMounted(true);
    // Next frame, so the closed state paints first and the transition runs.
    requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
  }, []);

  const hide = useCallback(() => {
    setOpen(false);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMounted(false), CLOSE_MS);
  }, []);

  useEffect(() => {
    showRef.current = show;
  });

  useEffect(() => () => clearTimeout(timer.current), []);

  // Google map with the office marker pinned to its coordinates, so it stays
  // on the office while the visitor pans, zooms or switches to satellite.
  useEffect(() => {
    const el = mapEl.current;
    if (!el) return;
    let cancelled = false;
    let marker: google.maps.marker.AdvancedMarkerElement | undefined;

    // Google calls this when the key is rejected (wrong key, domain not allowed, billing off).
    const w = window as unknown as { gm_authFailure?: () => void };
    w.gm_authFailure = () => setFailed(true);

    loadGoogleMaps()
      .then(async () => {
        const [{ Map }, { AdvancedMarkerElement }] = await Promise.all([
          google.maps.importLibrary("maps") as Promise<google.maps.MapsLibrary>,
          google.maps.importLibrary("marker") as Promise<google.maps.MarkerLibrary>,
        ]);
        if (cancelled) return;

        const map = new Map(el, {
          center: { lat: LAT, lng: LNG },
          zoom: 18,
          mapId: MAP_ID,
          // Wheel scrolls the page; Ctrl + wheel zooms. On touch, two fingers pan the map.
          gestureHandling: "cooperative",
          mapTypeControl: true,
          mapTypeControlOptions: {
            position: google.maps.ControlPosition.TOP_LEFT,
          },
          streetViewControl: true,
          fullscreenControl: false,
          zoomControl: true,
          scaleControl: true,
          clickableIcons: true,
        });

        const content = document.createElement("div");
        content.className = "office-map__marker";
        content.innerHTML = `<span class="office-map__hint">स्थान हेर्न यहाँ क्लिक गर्नुहोस्</span>${PIN_SVG}<strong class="office-map__label">${NAME}</strong>`;

        marker = new AdvancedMarkerElement({
          map,
          position: { lat: LAT, lng: LNG },
          content,
          title: `${NAME} को स्थान पूर्वावलोकन गर्नुहोस्`,
          gmpClickable: true,
          zIndex: 1000,
        });
        marker.addEventListener("gmp-click", () => showRef.current());
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      if (marker) marker.map = null;
      delete w.gm_authFailure;
    };
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") hide();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mounted, hide]);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  return (
    <div className="office-map">
      <div className="office-map__frame">
        <div
          aria-label={`${NAME} को नक्सा`}
          className="office-map__canvas"
          ref={mapEl}
          role="region"
        />

        {failed && (
          <div className="office-map__fallback">
            <p>नक्सा लोड हुन सकेन।</p>
            <button className="btn btn--primary" onClick={show} type="button">
              स्थान हेर्न यहाँ क्लिक गर्नुहोस्
            </button>
          </div>
        )}

        {mounted && (
          <div
            aria-label="स्थानको पूर्वावलोकन"
            className="office-preview"
            data-open={open}
            role="dialog"
          >
            <iframe
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              src={previewSrc}
              title="जनसागर सहकारी स्थानको पूर्वावलोकन"
            />
            <button
              aria-label="पूर्वावलोकन बन्द गर्नुहोस्"
              className="office-preview__close"
              onClick={hide}
              ref={closeRef}
              type="button"
            >
              ✕
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
