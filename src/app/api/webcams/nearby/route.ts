import { NextRequest, NextResponse } from "next/server";

type WindyCamera = {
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

const WINDY_ENDPOINT = "https://api.windy.com/webcams/api/v3/webcams";

function toNumber(value: unknown) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : undefined;
  }

  if (typeof value === "string") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
  }

  return undefined;
}

function getArray(payload: any) {
  if (Array.isArray(payload?.webcams)) {
    return payload.webcams;
  }

  if (Array.isArray(payload?.result?.webcams)) {
    return payload.result.webcams;
  }

  if (Array.isArray(payload?.result)) {
    return payload.result;
  }

  if (Array.isArray(payload?.data)) {
    return payload.data;
  }

  return [];
}

function normalizeCamera(camera: any, index: number): WindyCamera {
  const latitude =
    toNumber(camera?.location?.latitude) ??
    toNumber(camera?.location?.lat) ??
    toNumber(camera?.latitude) ??
    toNumber(camera?.lat);
  const longitude =
    toNumber(camera?.location?.longitude) ??
    toNumber(camera?.location?.lng) ??
    toNumber(camera?.location?.lon) ??
    toNumber(camera?.longitude) ??
    toNumber(camera?.lng) ??
    toNumber(camera?.lon);
  const distanceMeters =
    toNumber(camera?.location?.distance) ??
    toNumber(camera?.distance) ??
    toNumber(camera?.distanceMeters);
  const city = camera?.location?.city ?? camera?.city;
  const region = camera?.location?.region ?? camera?.region;
  const country = camera?.location?.country ?? camera?.country;

  return {
    id: String(camera?.id ?? camera?.webcamId ?? `windy-${index}`),
    title: camera?.title ?? camera?.name ?? city ?? "Nearby webcam",
    previewUrl:
      camera?.image?.current?.preview ??
      camera?.images?.current?.preview ??
      camera?.preview,
    detailUrl:
      camera?.urls?.detail ??
      camera?.urls?.web ??
      camera?.url?.current?.desktop ??
      camera?.url?.current?.mobile,
    playerUrl:
      camera?.player?.day?.embed ??
      camera?.player?.live?.embed ??
      camera?.urls?.player,
    streamUrl:
      camera?.player?.live?.hls ??
      camera?.player?.live?.url ??
      camera?.stream?.hls,
    latitude,
    longitude,
    locationLabel: [city, region, country].filter(Boolean).join(", ") || undefined,
    capturedAt:
      camera?.image?.current?.update ??
      camera?.images?.current?.update ??
      camera?.lastUpdated ??
      camera?.updatedAt,
    distanceKm: distanceMeters !== undefined ? Math.round((distanceMeters / 1000) * 10) / 10 : undefined,
  };
}

export async function GET(request: NextRequest) {
  const latitude = Number(request.nextUrl.searchParams.get("lat"));
  const longitude = Number(request.nextUrl.searchParams.get("lng"));
  const radiusKm = Math.min(100, Math.max(5, Number(request.nextUrl.searchParams.get("radiusKm") ?? 25)));
  const limit = Math.min(8, Math.max(1, Number(request.nextUrl.searchParams.get("limit") ?? 4)));

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return NextResponse.json({ enabled: false, cameras: [], message: "Valid latitude and longitude are required." }, { status: 400 });
  }

  const apiKey = process.env.WINDY_WEBCAMS_API_KEY;

  if (!apiKey) {
    return NextResponse.json({
      enabled: false,
      cameras: [],
      message: "Add WINDY_WEBCAMS_API_KEY to enable nearby verified webcam feeds.",
    });
  }

  const endpoint = new URL(WINDY_ENDPOINT);
  endpoint.searchParams.set("nearby", `${latitude},${longitude},${radiusKm}`);
  endpoint.searchParams.set("limit", String(limit));

  try {
    const response = await fetch(endpoint.toString(), {
      headers: {
        "x-windy-api-key": apiKey,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json({
        enabled: true,
        cameras: [],
        message: `Windy webcam lookup failed with status ${response.status}.`,
      }, { status: 502 });
    }

    const payload = await response.json();
    const cameras = getArray(payload).map(normalizeCamera).filter((camera: WindyCamera) => camera.previewUrl || camera.detailUrl || camera.playerUrl || camera.streamUrl);

    return NextResponse.json({
      enabled: true,
      cameras,
      message: cameras.length === 0 ? "No public webcams were returned for this project area." : undefined,
      fetchedAt: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json({
      enabled: true,
      cameras: [],
      message: error instanceof Error ? error.message : "Unable to reach Windy webcams service.",
    }, { status: 502 });
  }
}