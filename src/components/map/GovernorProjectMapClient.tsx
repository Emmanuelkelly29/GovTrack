"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Circle, CircleMarker, MapContainer, Popup, TileLayer, useMap } from "react-leaflet";
import { Crosshair, Expand, FileText, FileVideo, ImageIcon, MapPin, MinusSquare, ShieldCheck, ShieldAlert, Satellite } from "lucide-react";
import NearbyWebcamsPanel from "@/components/media/NearbyWebcamsPanel";
import { cn, getStatusConfig } from "@/lib/utils";

type MapProject = {
  id: string;
  title: string;
  ministry: string;
  lga: string;
  status: string;
  alertLevel: string;
  completionPercentage: number;
  latitude?: number;
  longitude?: number;
  contractorName?: string;
  latestReport?: {
    id?: string;
    reportDate: Date;
    percentageComplete: number;
    description?: string;
    imageUrls: string[];
    videoUrls: string[];
    reviewStatus: string;
    alignmentMeters?: number;
    locationVerification: string;
    credibilityScore: number;
    aiRecommendation: string;
    latitude?: number;
    longitude?: number;
  };
};

const MAP_CENTER: [number, number] = [6.95, 3.45];

function MapViewportController({
  selectedProject,
  statewide,
  inspectionMode,
}: {
  selectedProject?: MapProject;
  statewide: boolean;
  inspectionMode: boolean;
}) {
  const map = useMap();

  useEffect(() => {
    if (statewide || !selectedProject?.latitude || !selectedProject?.longitude) {
      map.setView(MAP_CENTER, 9, { animate: true });
      return;
    }

    const targetZoom = inspectionMode ? 18 : 16;

    map.flyTo([selectedProject.latitude, selectedProject.longitude], targetZoom, { animate: true, duration: 1.2 });
  }, [map, selectedProject, statewide, inspectionMode]);

  return null;
}

function MapResizeController({ resizeToken }: { resizeToken: string }) {
  const map = useMap();

  useEffect(() => {
    const refreshMap = () => {
      map.invalidateSize({ animate: false });
    };

    const timer = window.setTimeout(refreshMap, 150);
    const resizeTarget = map.getContainer().parentElement;

    if (resizeTarget && typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(() => {
        refreshMap();
      });

      observer.observe(resizeTarget);

      return () => {
        window.clearTimeout(timer);
        observer.disconnect();
      };
    }

    return () => {
      window.clearTimeout(timer);
    };
  }, [map, resizeToken]);

  return null;
}

function getMarkerTone(project: MapProject) {
  if (project.latestReport?.locationVerification === "MISMATCH") {
    return "#EF4444";
  }

  if (project.status === "COMPLETED") {
    return "#10B981";
  }

  if (project.status === "DELAYED") {
    return "#F59E0B";
  }

  return "#06B6D4";
}

function getCredibilityTone(score?: number) {
  if ((score ?? 0) >= 85) {
    return "text-green-300 bg-green-500/10 border-green-500/20";
  }

  if ((score ?? 0) >= 65) {
    return "text-amber-300 bg-amber-500/10 border-amber-500/20";
  }

  return "text-red-300 bg-red-500/10 border-red-500/20";
}

function getStreetViewUrl(latitude?: number, longitude?: number) {
  if (latitude === undefined || longitude === undefined) {
    return undefined;
  }

  return `https://www.google.com/maps?q=&layer=c&cbll=${latitude},${longitude}`;
}

function getMapillaryUrl(latitude?: number, longitude?: number) {
  if (latitude === undefined || longitude === undefined) {
    return undefined;
  }

  return `https://www.mapillary.com/app/?lat=${latitude}&lng=${longitude}&z=17`;
}

export default function GovernorProjectMapClient({ projects }: { projects: MapProject[] }) {
  const searchParams = useSearchParams();
  const mappedProjects = projects.filter((project) => project.latitude !== undefined && project.longitude !== undefined);
  const verifiedReports = mappedProjects.filter((project) => project.latestReport?.locationVerification === "VERIFIED").length;
  const mismatchedReports = mappedProjects.filter((project) => project.latestReport?.locationVerification === "MISMATCH").length;
  const avgCredibility = mappedProjects.length
    ? Math.round(mappedProjects.reduce((sum, project) => sum + (project.latestReport?.credibilityScore ?? 0), 0) / mappedProjects.length)
    : 0;
  const selectedProjectId = searchParams.get("projectId");
  const selectedReportId = searchParams.get("reportId");
  const requestedView = searchParams.get("view");

  const defaultProject = useMemo(() => {
    if (selectedProjectId) {
      return mappedProjects.find((project) => project.id === selectedProjectId) ?? mappedProjects[0];
    }

    if (selectedReportId) {
      return mappedProjects.find((project) => project.latestReport?.id === selectedReportId) ?? mappedProjects[0];
    }

    return mappedProjects[0];
  }, [mappedProjects, selectedProjectId, selectedReportId]);

  const [selectedProject, setSelectedProject] = useState<MapProject | undefined>(defaultProject);
  const [expanded, setExpanded] = useState(requestedView === "structure");
  const [statewide, setStatewide] = useState(!selectedProjectId && !selectedReportId);
  const [inspectionMode, setInspectionMode] = useState(requestedView === "structure");
  const [focusRingVisible, setFocusRingVisible] = useState(requestedView !== "structure");
  const [roadOverlayVisible, setRoadOverlayVisible] = useState(true);

  useEffect(() => {
    setSelectedProject(defaultProject);
    setStatewide(!selectedProjectId && !selectedReportId);
    setInspectionMode(requestedView === "structure");
    setExpanded(requestedView === "structure");
    setFocusRingVisible(requestedView !== "structure");
    setRoadOverlayVisible(true);
  }, [defaultProject, requestedView, selectedProjectId, selectedReportId]);

  const selectedLatitude = selectedProject?.latestReport?.latitude ?? selectedProject?.latitude;
  const selectedLongitude = selectedProject?.latestReport?.longitude ?? selectedProject?.longitude;
  const selectedStreetViewUrl = getStreetViewUrl(selectedLatitude, selectedLongitude);
  const selectedMapillaryUrl = getMapillaryUrl(selectedLatitude, selectedLongitude);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Live Report Credibility Map</h1>
        <p className="text-[#8BA3BE] text-sm mt-1">Every plotted pin uses the same project coordinates, latest report coordinates, and AI review signals shown on the project detail page.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Mapped Projects", value: mappedProjects.length, tone: "text-cyan-300 bg-cyan-500/10 border-cyan-500/20" },
          { label: "GPS Verified Reports", value: verifiedReports, tone: "text-green-300 bg-green-500/10 border-green-500/20" },
          { label: "Coordinate Mismatches", value: mismatchedReports, tone: "text-red-300 bg-red-500/10 border-red-500/20" },
          { label: "Average Credibility", value: `${avgCredibility}/100`, tone: "text-amber-300 bg-amber-500/10 border-amber-500/20" },
        ].map((item) => (
          <div key={item.label} className="card p-4">
            <div className={cn("inline-flex rounded-xl border px-3 py-1 text-xs font-semibold", item.tone)}>{item.label}</div>
            <div className="text-3xl font-black text-white mt-3">{item.value}</div>
          </div>
        ))}
      </div>

      <div className={cn("card overflow-hidden p-4", expanded && "ring-1 ring-cyan-400/30")}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-white font-semibold">Statewide to Project-Axis Drilldown</h2>
            <p className="text-sm text-[#8BA3BE] mt-1">All map views now stay on aerial imagery. Start from the full Ogun map, click any project signal to zoom to its axis, then switch to structure close-up for the tightest stable overhead inspection while the selected report text stays below the map.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => { setStatewide(true); setInspectionMode(false); }} className="btn-ghost text-xs py-1.5 px-3">Whole State Aerial</button>
            {selectedProject && <button onClick={() => { setStatewide(false); setInspectionMode(false); }} className="btn-ghost text-xs py-1.5 px-3">Focus Project Axis</button>}
            {selectedProject && <button onClick={() => { setStatewide(false); setInspectionMode(false); }} className="btn-ghost text-xs py-1.5 px-3">
              <Satellite className="w-3.5 h-3.5" />
              Project Aerial View
            </button>}
            {selectedProject && <button onClick={() => { setStatewide(false); setInspectionMode(true); setExpanded(true); setFocusRingVisible(false); }} className="btn-primary text-xs py-1.5 px-3">
              <Crosshair className="w-3.5 h-3.5" />
              Structure Close-Up
            </button>}
            {selectedProject && <button onClick={() => setFocusRingVisible((current) => !current)} className="btn-ghost text-xs py-1.5 px-3">
              {focusRingVisible ? "Hide Focus Ring" : "Show Focus Ring"}
            </button>}
            <button onClick={() => setRoadOverlayVisible((current) => !current)} className="btn-ghost text-xs py-1.5 px-3">
              {roadOverlayVisible ? "Hide Road Lines" : "Show Road Lines"}
            </button>
            <button onClick={() => setExpanded((current) => !current)} className="btn-primary text-xs py-1.5 px-3">
              {expanded ? <MinusSquare className="w-3.5 h-3.5" /> : <Expand className="w-3.5 h-3.5" />}
              {expanded ? "Lock Map Size" : "Enable Drag Resize"}
            </button>
          </div>
        </div>
        {expanded && (
          <div className="mb-4 rounded-2xl border border-white/8 bg-white/4 p-4 text-sm text-cyan-100">
            Drag the bottom edge of the map panel to expand it as much as you want. The map will redraw tiles while you resize it.
          </div>
        )}
        <div className="mb-4 rounded-2xl border border-cyan-500/20 bg-cyan-500/8 p-3 text-xs text-cyan-100">
          Structure close-up now over-scales the sharpest stable free aerial tile and adds road-line labels on top so roofs and road edges are easier to inspect.
        </div>
        <div
          className={cn("w-full overflow-hidden rounded-2xl", expanded && "resize-y overflow-auto")}
          style={{ height: expanded ? "90vh" : inspectionMode ? "88vh" : "560px", minHeight: "560px" }}
        >
          <MapContainer
            center={MAP_CENTER}
            zoom={9}
            scrollWheelZoom
            maxZoom={19}
            className="h-full w-full rounded-2xl overflow-hidden"
          >
          <TileLayer
            attribution='Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community'
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            maxZoom={19}
            maxNativeZoom={17}
          />
          {roadOverlayVisible && (
            <TileLayer
              attribution='Road labels &copy; Esri'
              url="https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"
              maxZoom={19}
              maxNativeZoom={19}
              opacity={0.9}
            />
          )}
          <MapResizeController resizeToken={`${expanded}-${inspectionMode}-${selectedProject?.id ?? "none"}`} />
          <MapViewportController selectedProject={selectedProject} statewide={statewide} inspectionMode={inspectionMode} />
          {mappedProjects.map((project) => {
            const popupLatitude = project.latestReport?.latitude ?? project.latitude;
            const popupLongitude = project.latestReport?.longitude ?? project.longitude;
            const popupStreetViewUrl = getStreetViewUrl(popupLatitude, popupLongitude);
            const popupMapillaryUrl = getMapillaryUrl(popupLatitude, popupLongitude);

            return (
            <CircleMarker
              key={project.id}
              center={[project.latitude as number, project.longitude as number]}
              radius={selectedProject?.id === project.id && inspectionMode ? 8 : selectedProject?.id === project.id ? 12 : 10}
              eventHandlers={{
                click: () => {
                  setSelectedProject(project);
                  setStatewide(false);
                },
              }}
              pathOptions={{ color: "#08111e", weight: 2, fillColor: getMarkerTone(project), fillOpacity: 0.92 }}
            >
              {selectedProject?.id === project.id && focusRingVisible && (
                <Circle
                  center={[project.latitude as number, project.longitude as number]}
                  radius={inspectionMode ? Math.max(55, (project.latestReport?.alignmentMeters ?? 80) + 40) : Math.max(180, (project.latestReport?.alignmentMeters ?? 260) + 220)}
                  pathOptions={{ color: getMarkerTone(project), fillColor: getMarkerTone(project), fillOpacity: inspectionMode ? 0.02 : 0.08, weight: inspectionMode ? 1 : 1.5 }}
                />
              )}
              <Popup>
                <div className="space-y-3 min-w-[240px]">
                  <div>
                    <div className="text-white font-semibold text-sm">{project.title}</div>
                    <div className="text-xs text-[#8BA3BE] mt-1">{project.lga} · {project.ministry}</div>
                  </div>
                  <div className="flex flex-wrap gap-2 text-[11px]">
                    <span className={cn("badge border", getStatusConfig(project.status as any).color, getStatusConfig(project.status as any).bg, getStatusConfig(project.status as any).border)}>{getStatusConfig(project.status as any).label}</span>
                    {project.latestReport && <span className={cn("rounded-full border px-2 py-1 font-semibold", getCredibilityTone(project.latestReport.credibilityScore))}>Credibility {project.latestReport.credibilityScore}</span>}
                  </div>
                  {project.latestReport ? (
                    <>
                      <div className="grid grid-cols-2 gap-2 text-xs text-[#8BA3BE]">
                        <div className="rounded-xl bg-white/4 p-2">
                          <div className="text-[#4A6580]">Alignment</div>
                          <div className="text-white font-medium mt-1">{project.latestReport.alignmentMeters !== undefined ? `${project.latestReport.alignmentMeters}m` : "N/A"}</div>
                        </div>
                        <div className="rounded-xl bg-white/4 p-2">
                          <div className="text-[#4A6580]">Verification</div>
                          <div className="text-white font-medium mt-1">{project.latestReport.locationVerification}</div>
                        </div>
                        <div className="rounded-xl bg-white/4 p-2">
                          <div className="text-[#4A6580]">Media</div>
                          <div className="text-white font-medium mt-1">{project.latestReport.imageUrls.length} images · {project.latestReport.videoUrls.length} videos</div>
                        </div>
                        <div className="rounded-xl bg-white/4 p-2">
                          <div className="text-[#4A6580]">Reported progress</div>
                          <div className="text-white font-medium mt-1">{project.latestReport.percentageComplete}%</div>
                        </div>
                      </div>
                      <p className="text-xs text-[#8BA3BE] leading-5">{project.latestReport.aiRecommendation}</p>
                    </>
                  ) : (
                    <p className="text-xs text-[#8BA3BE]">No progress report has been attached yet.</p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => { setSelectedProject(project); setStatewide(false); setInspectionMode(false); }} className="inline-flex items-center gap-2 text-xs text-cyan-300 hover:text-white transition-colors">
                      <MapPin className="w-3.5 h-3.5" /> Focus axis
                    </button>
                    <button onClick={() => { setSelectedProject(project); setStatewide(false); setInspectionMode(false); }} className="inline-flex items-center gap-2 text-xs text-cyan-300 hover:text-white transition-colors">
                      <Satellite className="w-3.5 h-3.5" /> Aerial close view
                    </button>
                    <button onClick={() => { setSelectedProject(project); setStatewide(false); setInspectionMode(true); setExpanded(true); setFocusRingVisible(false); }} className="inline-flex items-center gap-2 text-xs text-cyan-300 hover:text-white transition-colors">
                      <Crosshair className="w-3.5 h-3.5" /> Inspect structure close-up
                    </button>
                    {popupStreetViewUrl && (
                      <a href={popupStreetViewUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs text-cyan-300 hover:text-white transition-colors">
                        <MapPin className="w-3.5 h-3.5" /> Open street-level view
                      </a>
                    )}
                    {popupMapillaryUrl && (
                      <a href={popupMapillaryUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs text-cyan-300 hover:text-white transition-colors">
                        <ImageIcon className="w-3.5 h-3.5" /> Open Mapillary view
                      </a>
                    )}
                    <a href={`/projects/${project.id}`} className="inline-flex items-center gap-2 text-xs text-cyan-300 hover:text-white transition-colors">
                      <MapPin className="w-3.5 h-3.5" /> Open project evidence page
                    </a>
                  </div>
                </div>
              </Popup>
            </CircleMarker>
            );
          })}
          </MapContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1.25fr_0.75fr] gap-6">
        <div className="card p-6">
          <h2 className="text-white font-semibold mb-4">Selected Report Feed</h2>
          {selectedProject?.latestReport ? (
            <div className="rounded-2xl border border-white/8 bg-white/3 p-5 mb-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <Link href={`/projects/${selectedProject.id}`} className="text-white font-semibold hover:text-green-300 transition-colors">{selectedProject.title}</Link>
                  <p className="text-sm text-[#8BA3BE] mt-1">{selectedProject.lga} · {selectedProject.ministry}</p>
                </div>
                <div className={cn("inline-flex rounded-full border px-3 py-1 text-xs font-semibold", getCredibilityTone(selectedProject.latestReport.credibilityScore))}>
                  Credibility {selectedProject.latestReport.credibilityScore}
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4 text-sm">
                <div className="rounded-xl bg-white/4 p-3">
                  <div className="text-[#4A6580] text-xs mb-1">Submitted coordinate</div>
                  <Link href={`/projects/map?projectId=${selectedProject.id}&reportId=${selectedProject.latestReport.id}&view=structure`} className="text-cyan-300 font-medium hover:text-white transition-colors">
                    {selectedProject.latestReport.latitude?.toFixed(4) ?? "N/A"}, {selectedProject.latestReport.longitude?.toFixed(4) ?? "N/A"}
                  </Link>
                </div>
                <div className="rounded-xl bg-white/4 p-3">
                  <div className="text-[#4A6580] text-xs mb-1">Alignment</div>
                  <div className="text-white font-medium">{selectedProject.latestReport.alignmentMeters !== undefined ? `${selectedProject.latestReport.alignmentMeters}m` : "No GPS"}</div>
                </div>
                <div className="rounded-xl bg-white/4 p-3">
                  <div className="text-[#4A6580] text-xs mb-1">Media Count</div>
                  <div className="text-white font-medium">{selectedProject.latestReport.imageUrls.length} images · {selectedProject.latestReport.videoUrls.length} videos</div>
                </div>
                <div className="rounded-xl bg-white/4 p-3">
                  <div className="text-[#4A6580] text-xs mb-1">Reported Progress</div>
                  <div className="text-white font-medium">{selectedProject.latestReport.percentageComplete}%</div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <button onClick={() => { setStatewide(false); setInspectionMode(true); setExpanded(true); setFocusRingVisible(false); }} className="btn-primary text-xs py-1.5 px-3">
                  <Crosshair className="w-3.5 h-3.5" /> Inspect structure close-up
                </button>
                <button onClick={() => { setInspectionMode(false); setStatewide(false); }} className="btn-ghost text-xs py-1.5 px-3">
                  <Satellite className="w-3.5 h-3.5" /> Return to aerial close view
                </button>
                <button onClick={() => setFocusRingVisible((current) => !current)} className="btn-ghost text-xs py-1.5 px-3">
                  {focusRingVisible ? "Hide Focus Ring" : "Show Focus Ring"}
                </button>
                <button onClick={() => setRoadOverlayVisible((current) => !current)} className="btn-ghost text-xs py-1.5 px-3">
                  {roadOverlayVisible ? "Hide Road Lines" : "Show Road Lines"}
                </button>
                {selectedStreetViewUrl && (
                  <a href={selectedStreetViewUrl} target="_blank" rel="noreferrer" className="btn-ghost text-xs py-1.5 px-3">
                    <MapPin className="w-3.5 h-3.5" /> Street-level imagery
                  </a>
                )}
                {selectedMapillaryUrl && (
                  <a href={selectedMapillaryUrl} target="_blank" rel="noreferrer" className="btn-ghost text-xs py-1.5 px-3">
                    <ImageIcon className="w-3.5 h-3.5" /> Mapillary imagery
                  </a>
                )}
              </div>

              <div className="mt-4">
                <NearbyWebcamsPanel latitude={selectedLatitude} longitude={selectedLongitude} title={selectedProject.title} compact />
              </div>

              {selectedProject.latestReport.description && (
                <div className="mt-4">
                  <div className="flex items-center gap-2 text-sm text-white font-medium mb-2"><FileText className="w-4 h-4 text-green-400" /> Field note below the current map view</div>
                  <p className="text-sm text-[#8BA3BE] leading-6">{selectedProject.latestReport.description}</p>
                </div>
              )}

              <div className="mt-4 rounded-2xl border border-white/8 bg-white/2 p-4">
                <div className="text-xs text-[#4A6580] mb-1">AI recommendation</div>
                <div className="text-sm text-white leading-6">{selectedProject.latestReport.aiRecommendation}</div>
              </div>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
                {selectedProject.latestReport.imageUrls.slice(0, 2).map((url) => (
                  <img key={url} src={url} alt={`${selectedProject.title} report preview`} className="h-36 w-full rounded-xl border border-white/8 object-cover" />
                ))}
                {selectedProject.latestReport.videoUrls.slice(0, 1).map((url) => (
                  <div key={url} className="relative overflow-hidden rounded-xl border border-white/8 bg-[#07111f]">
                    <img src={url} alt={`${selectedProject.title} video preview`} className="h-36 w-full object-cover" />
                    <div className="absolute inset-0 bg-black/20" />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-white/8 bg-white/3 p-5 mb-5 text-sm text-[#8BA3BE]">Select a project signal on the map to keep its latest report visible below while you inspect the area.</div>
          )}

          <h3 className="text-white font-semibold mb-4">Mapped Oversight Feed</h3>
          <div className="space-y-3">
            {mappedProjects.map((project) => (
              <button key={project.id} onClick={() => { setSelectedProject(project); setStatewide(false); setInspectionMode(false); }} className="w-full text-left rounded-2xl border border-white/8 bg-white/3 p-4 flex flex-wrap items-start justify-between gap-3 hover:border-green-500/20 transition-colors">
                <div className="min-w-0 flex-1">
                  <Link href={`/projects/${project.id}`} className="text-white font-medium hover:text-green-300 transition-colors">{project.title}</Link>
                  <div className="text-xs text-[#4A6580] mt-1">{project.lga} · {project.contractorName || "Pending assignment"}</div>
                  {project.latestReport && (
                    <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-[#8BA3BE]">
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/10 px-2 py-1"><ImageIcon className="w-3 h-3" /> {project.latestReport.imageUrls.length} images</span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/10 px-2 py-1"><FileVideo className="w-3 h-3" /> {project.latestReport.videoUrls.length} videos</span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/10 px-2 py-1"><Crosshair className="w-3 h-3" /> {project.latestReport.alignmentMeters !== undefined ? `${project.latestReport.alignmentMeters}m alignment` : "No GPS"}</span>
                    </div>
                  )}
                </div>
                <div className="text-right">
                  {project.latestReport ? (
                    <div className={cn("inline-flex rounded-full border px-3 py-1 text-xs font-semibold", getCredibilityTone(project.latestReport.credibilityScore))}>
                      Credibility {project.latestReport.credibilityScore}
                    </div>
                  ) : (
                    <div className="inline-flex rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-[#8BA3BE]">Awaiting report</div>
                  )}
                  <div className="text-xs text-[#4A6580] mt-2">{project.completionPercentage}% project completion</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-white font-semibold mb-4">Verification Logic</h2>
          <div className="space-y-4 text-sm text-[#8BA3BE] leading-6">
            <div className="rounded-2xl border border-green-500/15 bg-green-500/8 p-4">
              <div className="flex items-center gap-2 text-green-300 font-semibold mb-1"><ShieldCheck className="w-4 h-4" /> VERIFIED</div>
              Report coordinates land within 150m of the registered project site.
            </div>
            <div className="rounded-2xl border border-amber-500/15 bg-amber-500/8 p-4">
              <div className="flex items-center gap-2 text-amber-300 font-semibold mb-1"><Crosshair className="w-4 h-4" /> NEARBY</div>
              Report coordinates are close, but should be spot-checked against field notes.
            </div>
            <div className="rounded-2xl border border-red-500/15 bg-red-500/8 p-4">
              <div className="flex items-center gap-2 text-red-300 font-semibold mb-1"><ShieldAlert className="w-4 h-4" /> MISMATCH</div>
              Report coordinates diverge from the registered site and reduce credibility until revalidated.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}