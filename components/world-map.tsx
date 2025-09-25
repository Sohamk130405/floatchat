/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import * as turf from "@turf/turf";
import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, MapPin, Info } from "lucide-react";
import type { Polygon, Feature } from "geojson";

interface ArgoFloat {
  id: string;
  lat: number;
  lng: number;
  platform: string;
  date: string;
  cycle: number;
}

interface WorldMapProps {
  onFloatSelect?: (float: ArgoFloat) => void;
  selectedFloat?: ArgoFloat | null;
}

export function WorldMap({ onFloatSelect, selectedFloat }: WorldMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<any>(null);
  const [floats, setFloats] = useState<ArgoFloat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const markersRef = useRef<any[]>([]);
  const leafletRef = useRef<any>(null);
  const loadedPolygons = useRef<Feature<Polygon>[]>([]);

  const fetchFloatsForBounds = async () => {
    if (!map) return;

    const bounds = map.getBounds();
    const sw = bounds.getSouthWest();
    const nw = bounds.getNorthWest();
    const ne = bounds.getNorthEast();
    const se = bounds.getSouthEast();

    const polygon = turf.polygon([
      [
        [sw.lng, sw.lat],
        [nw.lng, nw.lat],
        [ne.lng, ne.lat],
        [se.lng, se.lat],
        [sw.lng, sw.lat],
      ],
    ]);

    // Skip if already covered
    const isCovered = loadedPolygons.current.some((loadedPoly) =>
      turf.booleanContains(loadedPoly, polygon)
    );
    if (isCovered) return;

    // Handle partial overlap safely
    const fetchPolygon: turf.AllGeoJSON | null = polygon;

    // loadedPolygons.current.forEach((loadedPoly) => {
    //   if (
    //     fetchPolygon &&
    //     fetchPolygon.type === "Feature" &&
    //     fetchPolygon.geometry.type.includes("Polygon")
    //   ) {
    //     try {
    //       const diff = turf.difference(
    //         fetchPolygon as Feature<Polygon | MultiPolygon>,
    //         loadedPoly
    //       );
    //       if (!diff) {
    //         fetchPolygon = null; // fully overlapped
    //       } else {
    //         fetchPolygon = diff; // may be Polygon or MultiPolygon
    //       }
    //     } catch (e) {
    //       console.warn("Skipping invalid difference:", e);
    //     }
    //   }
    // });

    if (!fetchPolygon) return;

    const startDate = new Date(
      Date.now() - 7 * 24 * 60 * 60 * 1000
    ).toISOString();
    const endDate = new Date().toISOString();

    // Build polygons for API (handle MultiPolygon case)
    let polygons: number[][][] = [];
    if (fetchPolygon.geometry.type === "Polygon") {
      polygons = [fetchPolygon.geometry.coordinates[0] as number[][]];
    } else if (fetchPolygon.geometry.type === "MultiPolygon") {
      polygons = (fetchPolygon.geometry.coordinates as number[][][][]).map(
        (coords) => coords[0]
      );
    } else {
      // Not a Polygon or MultiPolygon, skip
      return;
    }

    for (const poly of polygons) {
      const url = `https://argovis-api.colorado.edu/argo?compression=minimal&startDate=${startDate}&endDate=${endDate}&polygon=${encodeURIComponent(
        JSON.stringify(poly)
      )}&source=argo_core`;

      try {
        const response = await fetch(url, {
          headers: { accept: "application/json" },
        });
        if (!response.ok) throw new Error(`API error: ${response.status}`);

        const floatsFromApi = await response.json();
        const transformedFloats = floatsFromApi.map((f: any[]) => ({
          id: f[0],
          lat: f[2],
          lng: f[1],
          date: f[3],
          sources: f[4],
          platform: f[5]?.[0] ?? "",
        }));

        setFloats((prev) => [...prev, ...transformedFloats]);
      } catch (err) {
        console.error("[v0] Float fetch error:", err);
        setError("Failed to fetch floats from ArgoVis API");
      }
    }

    // Mark this polygon as loaded
    loadedPolygons.current.push(polygon);
  };

  useEffect(() => {
    const loadLeaflet = async () => {
      if (typeof window === "undefined") return;

      try {
        // Dynamically import Leaflet
        const L = (await import("leaflet")).default;
        leafletRef.current = L;

        // Import CSS
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        document.head.appendChild(link);

        if (mapRef.current && !map) {
          const leafletMap = L.map(mapRef.current).setView([-12, 68], 4);

          L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "© OpenStreetMap contributors",
          }).addTo(leafletMap);

          setMap(leafletMap);
        }
      } catch (err) {
        setError("Failed to load map");
        console.error("[v0] Map loading error:", err);
      }
    };

    loadLeaflet();
  }, [map]);

  // useEffect(() => {
  //   const fetchFloats = async () => {
  //     try {
  //       setLoading(true);
  //       console.log("[v0] Fetching demo float data from proxy API...");

  //       const response = await fetch("/api/argo-floats", {
  //         headers: {
  //           Accept: "application/json",
  //         },
  //       });

  //       if (!response.ok) {
  //         throw new Error(`Proxy API error: ${response.status}`);
  //       }

  //       const transformedFloats = await response.json();
  //       console.log(
  //         "[v0] Received demo float data:",
  //         transformedFloats.length,
  //         "floats"
  //       );

  //       setFloats(transformedFloats);
  //     } catch (err) {
  //       console.error("[v0] Float fetch error:", err);
  //       setError("Failed to fetch demo float data from ArgoVis API");

  //       const fallbackFloats: ArgoFloat[] = [
  //         {
  //           id: "4902916",
  //           lat: -10.5,
  //           lng: 65.2,
  //           platform: "4902916",
  //           date: "2024-01-15",
  //           cycle: 245,
  //         },
  //         {
  //           id: "4902917",
  //           lat: -15.3,
  //           lng: 72.8,
  //           platform: "4902917",
  //           date: "2024-01-14",
  //           cycle: 189,
  //         },
  //         {
  //           id: "4902918",
  //           lat: -8.7,
  //           lng: 58.4,
  //           platform: "4902918",
  //           date: "2024-01-13",
  //           cycle: 312,
  //         },
  //         {
  //           id: "4902919",
  //           lat: -20.1,
  //           lng: 67.9,
  //           platform: "4902919",
  //           date: "2024-01-12",
  //           cycle: 156,
  //         },
  //         {
  //           id: "4902920",
  //           lat: -5.2,
  //           lng: 73.1,
  //           platform: "4902920",
  //           date: "2024-01-11",
  //           cycle: 278,
  //         },
  //         {
  //           id: "4902921",
  //           lat: -12.8,
  //           lng: 60.5,
  //           platform: "4902921",
  //           date: "2024-01-10",
  //           cycle: 198,
  //         },
  //         {
  //           id: "4902922",
  //           lat: -18.4,
  //           lng: 75.3,
  //           platform: "4902922",
  //           date: "2024-01-09",
  //           cycle: 334,
  //         },
  //         {
  //           id: "4902923",
  //           lat: -6.9,
  //           lng: 55.7,
  //           platform: "4902923",
  //           date: "2024-01-08",
  //           cycle: 167,
  //         },
  //         {
  //           id: "4902924",
  //           lat: -22.5,
  //           lng: 69.8,
  //           platform: "4902924",
  //           date: "2024-01-07",
  //           cycle: 289,
  //         },
  //         {
  //           id: "4902925",
  //           lat: -3.1,
  //           lng: 78.2,
  //           platform: "4902925",
  //           date: "2024-01-06",
  //           cycle: 145,
  //         },
  //       ];
  //       setFloats(fallbackFloats);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchFloats();
  // }, []);

  useEffect(() => {
    if (!map || !floats.length || !leafletRef.current) return;

    const L = leafletRef.current;

    // Clear existing markers
    markersRef.current.forEach((marker) => map.removeLayer(marker));
    markersRef.current = [];

    // Add new markers
    floats.forEach((float) => {
      const marker = L.circleMarker([float.lat, float.lng], {
        radius: 6,
        fillColor: selectedFloat?.id === float.id ? "#ef4444" : "#3b82f6",
        color: "#ffffff",
        weight: 2,
        opacity: 1,
        fillOpacity: 0.8,
      });

      marker.bindPopup(`
        <div class="p-2">
          <h3 class="font-semibold">Float ${float.platform}</h3>
          <p class="text-sm text-gray-600">Cycle: ${float.cycle}</p>
          <p class="text-sm text-gray-600">Date: ${float.date}</p>
          <p class="text-sm text-gray-600">Location: ${float.lat.toFixed(
            2
          )}, ${float.lng.toFixed(2)}</p>
        </div>
      `);

      marker.on("click", () => {
        onFloatSelect?.(float);
      });

      marker.addTo(map);
      markersRef.current.push(marker);
    });
  }, [map, floats, selectedFloat, onFloatSelect]);

  useEffect(() => {
    if (!map) return;
    setLoading(true);

    // Fetch on map moveend
    map.on("moveend", fetchFloatsForBounds);

    // Initial fetch
    fetchFloatsForBounds();
    setLoading(false);
    // Cleanup
    return () => {
      map.off("moveend", fetchFloatsForBounds);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map]);

  if (error) {
    return (
      <Card className="h-full p-0 flex items-center justify-center">
        <div className="text-center">
          <Info className="h-8 w-8 text-red-500 mx-auto mb-2" />
          <p className="text-red-600">{error}</p>
          <Button
            variant="outline"
            size="sm"
            className="mt-2 bg-transparent"
            onClick={() => window.location.reload()}
          >
            Retry
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="h-full p-0 relative">
      {loading && (
        <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Loading demo ARGO floats...</p>
          </div>
        </div>
      )}

      <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm rounded-lg p-2">
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-blue-600" />
          <span className="font-medium">{floats.length} Demo ARGO Floats</span>
        </div>
        <div className="text-xs text-gray-500 mt-1">Indian Ocean Region</div>
      </div>

      <div ref={mapRef} className="h-full w-full rounded-lg z-30" />
    </Card>
  );
}
