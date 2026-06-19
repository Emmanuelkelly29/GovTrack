"use client";

import { useEffect, useState } from "react";
import { Camera, ExternalLink, LoaderCircle, Radio, Video } from "lucide-react";

type WebcamRecord = {
  id: string;
  title: string;
  previewUrl?: string;
  detailUrl?: string;
  playerUrl?: string;
  streamUrl?: string;
  latitude?: number;
  longitude?: number;
  locationLabel?: string;
  capturedAt?: string;
  distanceKm?: number;
};

type WebcamApiResponse = {
  enabled: boolean;
  cameras: WebcamRecord[];
  message?: string;
  fetchedAt?: string;
};

type NearbyWebcamsPanelProps = {
  latitude?: number;
  longitude?: number;
  title: string;
  compact?: boolean;
};

function formatCapturedAt(value?: string) {
  if (!value) {
    return "Capture time unavailable";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Capture time unavailable";
  }

  return `Captured ${date.toLocaleString()}`;
}

export default function NearbyWebcamsPanel({ latitude, longitude, title, compact = false }: NearbyWebcamsPanelProps) {
  const [data, setData] = useState<WebcamApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (latitude === undefined || longitude === undefined) {
      setData(null);
      setError(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function loadWebcams() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`/api/webcams/nearby?lat=${latitude}&lng=${longitude}&radiusKm=30&limit=${compact ? 3 : 4}`, {
          signal: controller.signal,
          cache: "no-store",
        });
        const payload = (await response.json()) as WebcamApiResponse;

        if (!response.ok) {
          throw new Error(payload.message || "Unable to load nearby webcams.");
        }

        setData(payload);
      } catch (fetchError) {
        if ((fetchError as Error).name === "AbortError") {
          return;
        }

        setError(fetchError instanceof Error ? fetchError.message : "Unable to load nearby webcams.");
      } finally {
        setLoading(false);
      }
    }

    void loadWebcams();

    return () => {
      controller.abort();
    };
  }, [compact, latitude, longitude]);

  if (latitude === undefined || longitude === undefined) {
    return (
      <div className="rounded-2xl border border-white/8 bg-white/3 p-4 text-sm text-[#8BA3BE]">
        Nearby verified webcams need project coordinates before this panel can search for ground-level feeds.
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-white font-medium">
            <Camera className="w-4 h-4 text-cyan-300" />
            Nearby Verified Webcam Feeds
          </div>
          <p className="text-xs text-[#8BA3BE] mt-1">Ground-level public cameras near {title}. Feed availability depends on local coverage.</p>
        </div>
        {data?.fetchedAt && <div className="text-[11px] text-[#4A6580]">Refreshed {new Date(data.fetchedAt).toLocaleTimeString()}</div>}
      </div>

      {loading && (
        <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/8 bg-white/4 px-3 py-2 text-sm text-[#8BA3BE]">
          <LoaderCircle className="w-4 h-4 animate-spin" />
          Looking for nearby webcam feeds...
        </div>
      )}

      {!loading && error && (
        <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-200">
          {error}
        </div>
      )}

      {!loading && !error && data && !data.enabled && (
        <div className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/10 p-3 text-sm text-amber-100">
          {data.message}
        </div>
      )}

      {!loading && !error && data?.enabled && data.cameras.length === 0 && (
        <div className="mt-4 rounded-xl border border-white/8 bg-white/4 p-3 text-sm text-[#8BA3BE]">
          {data.message || "No public webcams were found near this project right now."}
        </div>
      )}

      {!loading && !error && data?.enabled && data.cameras.length > 0 && (
        <div className={`mt-4 grid gap-4 ${compact ? "grid-cols-1 xl:grid-cols-2" : "grid-cols-1 lg:grid-cols-2"}`}>
          {data.cameras.map((camera) => (
            <div key={camera.id} className="overflow-hidden rounded-2xl border border-white/8 bg-[#07111f]">
              {camera.previewUrl ? (
                <img src={camera.previewUrl} alt={camera.title} className="h-44 w-full object-cover" />
              ) : (
                <div className="flex h-44 items-center justify-center bg-white/5 text-[#4A6580]">Preview unavailable</div>
              )}
              <div className="p-4">
                <div className="text-white font-medium">{camera.title}</div>
                <div className="mt-1 text-xs text-[#8BA3BE]">{camera.locationLabel || "Location name unavailable"}</div>
                <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-[#8BA3BE]">
                  {camera.distanceKm !== undefined && <span className="rounded-full border border-white/10 px-2 py-1">{camera.distanceKm} km away</span>}
                  <span className="rounded-full border border-white/10 px-2 py-1">{formatCapturedAt(camera.capturedAt)}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {camera.detailUrl && (
                    <a href={camera.detailUrl} target="_blank" rel="noreferrer" className="btn-primary text-xs py-1.5 px-3">
                      <ExternalLink className="w-3.5 h-3.5" /> Open source page
                    </a>
                  )}
                  {camera.playerUrl && (
                    <a href={camera.playerUrl} target="_blank" rel="noreferrer" className="btn-ghost text-xs py-1.5 px-3">
                      <Video className="w-3.5 h-3.5" /> Open player
                    </a>
                  )}
                  {camera.streamUrl && (
                    <a href={camera.streamUrl} target="_blank" rel="noreferrer" className="btn-ghost text-xs py-1.5 px-3">
                      <Radio className="w-3.5 h-3.5" /> Open stream
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}