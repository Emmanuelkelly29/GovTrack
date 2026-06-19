import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, Calendar, ChevronLeft, Crosshair, ImageIcon, MapPin, PlayCircle, ScanSearch, Wallet, Wrench } from "lucide-react";
import NearbyWebcamsPanel from "@/components/media/NearbyWebcamsPanel";
import { getProjectDetailData } from "@/lib/server-data";
import { formatDate, formatNaira, getAlertConfig, getStatusConfig } from "@/lib/utils";
import { cn } from "@/lib/utils";

type ProjectDetailPageProps = {
  params: {
    id: string;
  };
};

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

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const project = await getProjectDetailData(params.id);

  if (!project) {
    notFound();
  }

  const status = getStatusConfig(project.status);
  const alert = getAlertConfig(project.alertLevel);
  const projectAlerts = project.alerts;
  const progressReports = project.progressReports;
  const latestReportWithCoords = progressReports.find((report) => report.latitude !== undefined && report.longitude !== undefined);
  const siteLatitude = latestReportWithCoords?.latitude ?? project.latitude ?? undefined;
  const siteLongitude = latestReportWithCoords?.longitude ?? project.longitude ?? undefined;
  const streetViewUrl = getStreetViewUrl(siteLatitude, siteLongitude);
  const mapillaryUrl = getMapillaryUrl(siteLatitude, siteLongitude);
  const latestVideoPreview = progressReports.find((report) => report.videoUrls.length > 0)?.videoUrls[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-[#8BA3BE] hover:text-white transition-colors">
            <ChevronLeft className="w-4 h-4" /> Back to all projects
          </Link>
          <h1 className="text-2xl font-bold text-white mt-3">{project.title}</h1>
          <p className="text-[#8BA3BE] text-sm mt-1">{project.description}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={cn("badge border", status.color, status.bg, status.border)}>{status.label}</span>
          <span className={cn(
            "badge",
            project.alertLevel === "FLASHING_RED" || project.alertLevel === "RED"
              ? "badge-danger"
              : project.alertLevel === "YELLOW"
                ? "badge-warning"
                : "badge-success"
          )}>
            {alert.label}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 space-y-5">
          <div className="card p-6">
            <h2 className="text-white font-semibold mb-4">Execution Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
                <div className="flex items-center gap-2 text-[#8BA3BE] mb-2"><MapPin className="w-4 h-4" /> Location</div>
                <div className="text-white font-medium">{project.location}</div>
                <div className="text-[#4A6580] mt-1">LGA: {project.lga}</div>
              </div>
              <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
                <div className="flex items-center gap-2 text-[#8BA3BE] mb-2"><Wrench className="w-4 h-4" /> Contractor</div>
                <div className="text-white font-medium">{project.contractorName || "Pending assignment"}</div>
                <div className="text-[#4A6580] mt-1">Ministry: {project.ministry}</div>
              </div>
              <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
                <div className="flex items-center gap-2 text-[#8BA3BE] mb-2"><Wallet className="w-4 h-4" /> Budget</div>
                <div className="text-white font-medium">{formatNaira(project.budget, true)}</div>
                <div className="text-[#4A6580] mt-1">Funding: {project.fundingSource.replace("_", " ")}</div>
              </div>
              <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
                <div className="flex items-center gap-2 text-[#8BA3BE] mb-2"><Calendar className="w-4 h-4" /> Timeline</div>
                <div className="text-white font-medium">{formatDate(project.startDate)} to {formatDate(project.endDate)}</div>
                <div className="text-[#4A6580] mt-1">Inspection: {project.inspectionStatus || "Pending"}</div>
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-[#8BA3BE]">Completion progress</span>
                <span className="text-white font-bold">{project.completionPercentage}%</span>
              </div>
              <div className="progress-bar-track">
                <div className="progress-bar-fill" style={{ width: `${project.completionPercentage}%` }} />
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-white font-semibold mb-4">Current Risk Notes</h2>
            <div className="space-y-3">
              {projectAlerts.length === 0 ? (
                <div className="rounded-2xl border border-green-500/15 bg-green-500/8 p-4 text-sm text-green-300">
                  No active alert escalation is attached to this project.
                </div>
              ) : (
                projectAlerts.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-white/8 bg-white/3 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-4 h-4 text-red-400" />
                      <span className="text-white font-medium">{project.title}</span>
                    </div>
                    <p className="text-sm text-[#8BA3BE]">{item.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="text-white font-semibold">Ground View & Site Camera Hub</h2>
                <p className="text-sm text-[#8BA3BE] mt-1">Use this panel to move from aerial inspection into available street-level imagery or the latest uploaded field video evidence.</p>
              </div>
              {siteLatitude !== undefined && siteLongitude !== undefined && (
                <Link href={`/projects/map?projectId=${project.id}&view=structure`} className="btn-ghost text-xs py-1.5 px-3">
                  Open aerial structure view
                </Link>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 text-sm">
              <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
                <div className="text-white font-medium">Google Street View</div>
                <p className="text-[#8BA3BE] mt-2 leading-6">Jump to the nearest ground-level road imagery around the project coordinates when Google coverage exists.</p>
                <div className="mt-4">
                  {streetViewUrl ? (
                    <a href={streetViewUrl} target="_blank" rel="noreferrer" className="btn-primary text-xs py-1.5 px-3">
                      Open street-level view
                    </a>
                  ) : (
                    <div className="text-[#4A6580] text-xs">Project coordinates are required before a street-level view can open.</div>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
                <div className="text-white font-medium">Mapillary Coverage</div>
                <p className="text-[#8BA3BE] mt-2 leading-6">Open public roadside imagery from Mapillary if a vehicle or camera survey has passed near the project corridor.</p>
                <div className="mt-4">
                  {mapillaryUrl ? (
                    <a href={mapillaryUrl} target="_blank" rel="noreferrer" className="btn-primary text-xs py-1.5 px-3">
                      Open Mapillary imagery
                    </a>
                  ) : (
                    <div className="text-[#4A6580] text-xs">Mapillary needs project coordinates before it can search nearby imagery.</div>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-white/8 bg-white/3 p-4">
                <div className="text-white font-medium">Latest Field Video</div>
                <p className="text-[#8BA3BE] mt-2 leading-6">Use the newest uploaded project clip as the closest available on-site scene view when no public street imagery is available.</p>
                <div className="mt-4">
                  {latestVideoPreview ? (
                    <a href={latestVideoPreview} target="_blank" rel="noreferrer" className="btn-primary text-xs py-1.5 px-3">
                      Open latest field clip
                    </a>
                  ) : (
                    <div className="text-[#4A6580] text-xs">No uploaded field video is attached to this project yet.</div>
                  )}
                </div>
              </div>
            </div>

            {siteLatitude !== undefined && siteLongitude !== undefined && (
              <div className="mt-4 rounded-2xl border border-cyan-500/20 bg-cyan-500/8 p-4 text-xs text-cyan-100 leading-6">
                Ground-level imagery is coverage-dependent and usually not live. Current launch point: {siteLatitude.toFixed(5)}, {siteLongitude.toFixed(5)}.
              </div>
            )}

            <div className="mt-4">
              <NearbyWebcamsPanel latitude={siteLatitude} longitude={siteLongitude} title={project.title} />
            </div>
          </div>

          <div className="card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="text-white font-semibold">Field Reports & Media Evidence</h2>
                <p className="text-sm text-[#8BA3BE] mt-1">This is where site photos and video submissions appear after contractors upload progress evidence.</p>
              </div>
              <Link href="/contractor/uploads" className="btn-ghost text-xs py-1.5 px-3">
                Add more evidence
              </Link>
            </div>

            {progressReports.length === 0 ? (
              <div className="rounded-2xl border border-white/8 bg-white/3 p-4 text-sm text-[#8BA3BE]">
                No report media has been attached to this project yet.
              </div>
            ) : (
              <div className="space-y-5">
                {progressReports.map((report) => (
                  <div key={report.id} className="rounded-2xl border border-white/8 bg-white/3 p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-white font-medium">{report.percentageComplete}% completion update</span>
                          <span className={cn(
                            "badge",
                            report.reviewStatus === "FLAGGED"
                              ? "badge-danger"
                              : report.reviewStatus === "PENDING_REVIEW"
                                ? "badge-warning"
                                : "badge-info"
                          )}>
                            {report.reviewStatus.replaceAll("_", " ")}
                          </span>
                        </div>
                        <p className="text-xs text-[#4A6580] mt-1">Submitted by {report.submittedByName} on {formatDate(report.reportDate)}</p>
                        {report.latitude !== undefined && report.longitude !== undefined && (
                          <Link href={`/projects/map?projectId=${project.id}&reportId=${report.id}&view=structure`} className="inline-flex items-center gap-1 text-xs text-cyan-300 hover:text-white transition-colors mt-2">
                            <MapPin className="w-3.5 h-3.5" />
                            Open submitted coordinate in structure close-up: {report.latitude.toFixed(4)}, {report.longitude.toFixed(4)}
                          </Link>
                        )}
                      </div>
                      {report.aiAnomalyDetected && (
                        <div className="rounded-xl border border-red-500/20 bg-red-500/8 px-3 py-2 text-xs text-red-300 flex items-center gap-2">
                          <ScanSearch className="w-4 h-4" />
                          AI flagged variance in reported progress
                        </div>
                      )}
                    </div>

                    <p className="text-sm text-[#8BA3BE] leading-6">{report.description}</p>

                    {(report.imageUrls.length > 0 || report.videoUrls.length > 0) && (
                      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mt-4">
                        <div>
                          <div className="flex items-center gap-2 text-sm text-white font-medium mb-3">
                            <ImageIcon className="w-4 h-4 text-cyan-400" /> Site Images
                          </div>
                          {report.imageUrls.length === 0 ? (
                            <div className="rounded-2xl border border-white/8 bg-white/2 p-4 text-sm text-[#4A6580]">No photo evidence in this submission.</div>
                          ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {report.imageUrls.map((url, index) => (
                                <Link key={url} href={url} target="_blank" className="group overflow-hidden rounded-2xl border border-white/8 bg-[#07111f]">
                                  <img src={url} alt={`${project.title} site evidence ${index + 1}`} className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
                                  <div className="px-3 py-2 text-xs text-[#8BA3BE]">Image evidence {index + 1}</div>
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>

                        <div>
                          <div className="flex items-center gap-2 text-sm text-white font-medium mb-3">
                            <PlayCircle className="w-4 h-4 text-amber-400" /> Video Evidence
                          </div>
                          {report.videoUrls.length === 0 ? (
                            <div className="rounded-2xl border border-white/8 bg-white/2 p-4 text-sm text-[#4A6580]">No video evidence in this submission.</div>
                          ) : (
                            <div className="space-y-3">
                              {report.videoUrls.map((url, index) => (
                                <Link key={url} href={url} target="_blank" className="group flex overflow-hidden rounded-2xl border border-white/8 bg-[#07111f]">
                                  <img src={url} alt={`${project.title} video evidence preview ${index + 1}`} className="h-24 w-36 object-cover" />
                                  <div className="flex flex-1 items-center justify-between px-4 py-3">
                                    <div>
                                      <div className="text-sm text-white font-medium">Video evidence preview {index + 1}</div>
                                      <div className="text-xs text-[#8BA3BE] mt-1">Oversight teams can open this clip from the report feed.</div>
                                    </div>
                                    <PlayCircle className="w-5 h-5 text-amber-400 transition-transform group-hover:scale-110" />
                                  </div>
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {(report.aiEstimatedCompletion !== undefined || report.aiAnomalyDescription) && (
                      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                        {report.aiEstimatedCompletion !== undefined && (
                          <div className="rounded-2xl border border-white/8 bg-white/2 p-3">
                            <div className="text-[#4A6580] text-xs mb-1">AI estimated completion</div>
                            <div className="text-white font-semibold">{report.aiEstimatedCompletion}%</div>
                          </div>
                        )}
                        {report.aiWorkSpeed && (
                          <div className="rounded-2xl border border-white/8 bg-white/2 p-3">
                            <div className="text-[#4A6580] text-xs mb-1">Observed work speed</div>
                            <div className="text-white font-semibold">{report.aiWorkSpeed}</div>
                          </div>
                        )}
                        {report.aiAnomalyDescription && (
                          <div className="rounded-2xl border border-white/8 bg-white/2 p-3 md:col-span-1">
                            <div className="text-[#4A6580] text-xs mb-1">AI note</div>
                            <div className="text-white font-semibold">{report.aiAnomalyDescription}</div>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                      <div className="rounded-2xl border border-white/8 bg-white/2 p-3">
                        <div className="text-[#4A6580] text-xs mb-1 flex items-center gap-1"><Crosshair className="w-3.5 h-3.5" /> Coordinate alignment</div>
                        <div className="text-white font-semibold">
                          {report.alignmentMeters !== undefined ? `${report.alignmentMeters}m from registered site` : "No report coordinates"}
                        </div>
                        <div className="text-xs mt-1 text-[#8BA3BE]">{report.locationVerification}</div>
                      </div>
                      <div className="rounded-2xl border border-white/8 bg-white/2 p-3">
                        <div className="text-[#4A6580] text-xs mb-1">Credibility score</div>
                        <div className="text-white font-semibold">{report.credibilityScore}/100</div>
                        <div className="text-xs mt-1 text-[#8BA3BE]">Media, review, AI, and GPS weighted together</div>
                      </div>
                      <div className="rounded-2xl border border-white/8 bg-white/2 p-3">
                        <div className="text-[#4A6580] text-xs mb-1">AI recommendation</div>
                        <div className="text-white font-semibold leading-5">{report.aiRecommendation}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-5">
          <div className="card p-6">
            <h2 className="text-white font-semibold mb-4">Quick Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#8BA3BE]">Project ID</span>
                <span className="text-white font-medium">{project.id}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#8BA3BE]">Alert State</span>
                <span className={cn("font-medium", alert.color)}>{alert.label}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#8BA3BE]">Coordinates</span>
                {project.latitude && project.longitude ? (
                  <Link href={`/projects/map?projectId=${project.id}&view=structure`} className="text-cyan-300 font-medium hover:text-white transition-colors">{project.latitude}, {project.longitude}</Link>
                ) : (
                  <span className="text-white font-medium">Unavailable</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}