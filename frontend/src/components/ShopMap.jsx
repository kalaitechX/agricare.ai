import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export default function ShopMap({
  centerLat,
  centerLon,
  locationName,
  shops,
  selectedShopId,
  onSelectShop,
  t,
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({});

  useEffect(() => {
    if (!containerRef.current || centerLat == null || centerLon == null) return;

    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }

    const map = L.map(containerRef.current, {
      center: [centerLat, centerLon],
      zoom: 12,
      scrollWheelZoom: true,
    });
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    // Search center marker
    const centerMarker = L.circleMarker([centerLat, centerLon], {
      radius: 9,
      fillColor: "#0284c7",
      color: "#ffffff",
      weight: 3,
      opacity: 1,
      fillOpacity: 0.95,
    }).addTo(map);
    centerMarker.bindPopup(
      `<div style="font-family:sans-serif;font-size:12px;"><strong>Search Location</strong><br/>${locationName || "Selected Area"}</div>`
    );

    const bounds = [[centerLat, centerLon]];
    markersRef.current = {};

    (shops || []).forEach((shop) => {
      const marker = L.circleMarker([shop.lat, shop.lon], {
        radius: 9,
        fillColor: "#15803d",
        color: "#ffffff",
        weight: 2.5,
        opacity: 1,
        fillOpacity: 0.95,
      }).addTo(map);

      marker.bindPopup(
        `<div style="font-family:sans-serif;font-size:12px;max-width:220px;">
          <div style="font-weight:700;color:#14532d;margin-bottom:2px;">${shop.name}</div>
          <div style="color:#475569;margin-bottom:4px;">${shop.category} • <strong>${shop.distance_km} km</strong></div>
          <div style="color:#64748b;font-size:11px;margin-bottom:6px;">${shop.address || ""}</div>
          <a href="${shop.directions_url}" target="_blank" rel="noopener noreferrer" style="color:#15803d;font-weight:700;text-decoration:underline;">Google Maps Directions →</a>
        </div>`
      );

      marker.on("click", () => {
        if (onSelectShop) onSelectShop(shop.id);
      });

      markersRef.current[shop.id] = marker;
      bounds.push([shop.lat, shop.lon]);
    });

    if (bounds.length > 1) {
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 14 });
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [centerLat, centerLon, locationName, shops]);

  useEffect(() => {
    if (!selectedShopId || !mapRef.current) return;
    const marker = markersRef.current[selectedShopId];
    if (marker) {
      mapRef.current.setView(marker.getLatLng(), Math.max(mapRef.current.getZoom(), 14), {
        animate: true,
      });
      marker.openPopup();
    }
  }, [selectedShopId]);

  return (
    <div className="agri-card overflow-hidden">
      <div className="px-4 py-2.5 bg-emerald-50/70 border-b border-emerald-100 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-bold text-forest-900">
          {t.shops.mapHeader} ({shops?.length || 0} {t.shops.shopsPinned})
        </span>
        <div className="flex items-center gap-4 text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-600 inline-block" />
            {t.shops.mapCenterLegend}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-forest-700 inline-block" />
            {t.shops.mapShopLegend}
          </span>
        </div>
      </div>
      <div ref={containerRef} className="w-full h-80 sm:h-96 z-0" />
    </div>
  );
}

