import { prisma } from "@/lib/prisma";
import { mockProgressReports } from "@/lib/mockData";
import type { AlertLevel, ProjectStatus, UserRole } from "@/types";

function toRadians(value: number) {
  return (value * Math.PI) / 180;
}

function distanceBetweenCoordsMeters(
  sourceLat?: number,
  sourceLng?: number,
  targetLat?: number,
  targetLng?: number
) {
  if (
    sourceLat === undefined ||
    sourceLng === undefined ||
    targetLat === undefined ||
    targetLng === undefined
  ) {
    return undefined;
  }

  const earthRadius = 6371000;
  const latDelta = toRadians(targetLat - sourceLat);
  const lngDelta = toRadians(targetLng - sourceLng);
  const startLat = toRadians(sourceLat);
  const endLat = toRadians(targetLat);

  const a =
    Math.sin(latDelta / 2) * Math.sin(latDelta / 2) +
    Math.cos(startLat) * Math.cos(endLat) * Math.sin(lngDelta / 2) * Math.sin(lngDelta / 2);

  return Math.round(earthRadius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function getLocationVerification(alignmentMeters?: number) {
  if (alignmentMeters === undefined) {
    return "UNVERIFIED";
  }

  if (alignmentMeters <= 150) {
    return "VERIFIED";
  }

  if (alignmentMeters <= 750) {
    return "NEARBY";
  }

  return "MISMATCH";
}

function getCredibilityScore(input: {
  alignmentMeters?: number;
  reviewStatus: string;
  aiConfidenceScore?: number;
  aiAnomalyDetected?: boolean;
  imageCount: number;
  videoCount: number;
}) {
  let score = 50;

  if (input.alignmentMeters !== undefined) {
    score += input.alignmentMeters <= 150 ? 24 : input.alignmentMeters <= 750 ? 12 : -18;
  }

  score += Math.min(10, input.imageCount * 3);
  score += Math.min(8, input.videoCount * 4);
  score += input.reviewStatus === "REVIEWED" ? 10 : input.reviewStatus === "PENDING_REVIEW" ? 3 : -6;

  if (input.aiConfidenceScore !== undefined) {
    score += Math.round(input.aiConfidenceScore * 10);
  }

  if (input.aiAnomalyDetected) {
    score -= 15;
  }

  return Math.max(0, Math.min(100, score));
}

function getAiRecommendation(input: {
  projectTitle: string;
  locationVerification: string;
  reviewStatus: string;
  aiAnomalyDetected?: boolean;
  aiWorkSpeed?: string;
  aiDaysToComplete?: number;
}) {
  if (input.locationVerification === "MISMATCH") {
    return `Dispatch an inspection team to ${input.projectTitle} and require a fresh geo-tagged upload before the next payment milestone.`;
  }

  if (input.aiAnomalyDetected) {
    return `Place ${input.projectTitle} under enhanced review, compare media against the BOQ milestone, and request a corrective action plan within 72 hours.`;
  }

  if (input.aiWorkSpeed === "SLOW") {
    return `Maintain weekly monitoring on ${input.projectTitle} and verify contractor recovery actions against the remaining ${input.aiDaysToComplete ?? "projected"} delivery days.`;
  }

  if (input.reviewStatus === "PENDING_REVIEW") {
    return `Review the newly submitted media pack for ${input.projectTitle}, confirm GPS alignment, and clear the report for executive visibility.`;
  }

  return `Coordinates and media for ${input.projectTitle} are consistent. Keep this report in the live map feed and continue routine oversight.`;
}

function normalizeProgressReport(
  project: { title: string; latitude?: number | null; longitude?: number | null },
  report: {
    id: string;
    reportDate: Date;
    percentageComplete: number;
    description: string;
    imageUrls: string[];
    videoUrls: string[];
    latitude?: number | null;
    longitude?: number | null;
    submittedByName: string;
    contractorName?: string;
    reviewStatus: string;
    aiEstimatedCompletion?: number | null;
    aiWorkSpeed?: string | null;
    aiDaysToComplete?: number | null;
    aiAnomalyDetected?: boolean | null;
    aiAnomalyDescription?: string | null;
    aiConfidenceScore?: number | null;
    createdAt: Date;
  }
) {
  const alignmentMeters = distanceBetweenCoordsMeters(
    project.latitude ?? undefined,
    project.longitude ?? undefined,
    report.latitude ?? undefined,
    report.longitude ?? undefined
  );
  const locationVerification = getLocationVerification(alignmentMeters);
  const credibilityScore = getCredibilityScore({
    alignmentMeters,
    reviewStatus: report.reviewStatus,
    aiConfidenceScore: report.aiConfidenceScore ?? undefined,
    aiAnomalyDetected: report.aiAnomalyDetected ?? undefined,
    imageCount: report.imageUrls.length,
    videoCount: report.videoUrls.length,
  });

  return {
    id: report.id,
    reportDate: report.reportDate,
    percentageComplete: report.percentageComplete,
    description: report.description,
    imageUrls: report.imageUrls,
    videoUrls: report.videoUrls,
    latitude: report.latitude ?? undefined,
    longitude: report.longitude ?? undefined,
    submittedByName: report.submittedByName,
    contractorName: report.contractorName,
    reviewStatus: report.reviewStatus,
    aiEstimatedCompletion: report.aiEstimatedCompletion ?? undefined,
    aiWorkSpeed: report.aiWorkSpeed ?? undefined,
    aiDaysToComplete: report.aiDaysToComplete ?? undefined,
    aiAnomalyDetected: report.aiAnomalyDetected ?? undefined,
    aiAnomalyDescription: report.aiAnomalyDescription ?? undefined,
    aiConfidenceScore: report.aiConfidenceScore ?? undefined,
    createdAt: report.createdAt,
    alignmentMeters,
    locationVerification,
    credibilityScore,
    aiRecommendation: getAiRecommendation({
      projectTitle: project.title,
      locationVerification,
      reviewStatus: report.reviewStatus,
      aiAnomalyDetected: report.aiAnomalyDetected ?? undefined,
      aiWorkSpeed: report.aiWorkSpeed ?? undefined,
      aiDaysToComplete: report.aiDaysToComplete ?? undefined,
    }),
  };
}

function decimalToNumber(value: unknown): number {
  if (typeof value === "number") {
    return value;
  }

  if (value && typeof value === "object" && "toNumber" in value && typeof value.toNumber === "function") {
    return value.toNumber();
  }

  return Number(value ?? 0);
}

export async function getUsersData() {
  return prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      role: true,
      ministry: true,
      lga: true,
      isVerified: true,
      isActive: true,
      createdAt: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getUserDetailData(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      username: true,
      phone: true,
      role: true,
      ministry: true,
      lga: true,
      nin: true,
      isVerified: true,
      isActive: true,
      lastLogin: true,
      createdAt: true,
      updatedAt: true,
      auditLogs: {
        orderBy: { createdAt: "desc" },
        take: 6,
        select: {
          id: true,
          action: true,
          resourceType: true,
          details: true,
          ipAddress: true,
          createdAt: true,
        },
      },
    },
  });
}

export async function getContractorsData() {
  const contractors = await prisma.contractor.findMany({
    select: {
      id: true,
      companyName: true,
      cacNumber: true,
      taxClearance: true,
      bvn: true,
      nin: true,
      email: true,
      phone: true,
      address: true,
      directorName: true,
      performanceScore: true,
      isVerified: true,
      verificationStatus: true,
      createdAt: true,
      projects: {
        select: {
          id: true,
          status: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return contractors.map((contractor) => {
    const completedProjects = contractor.projects.filter((project) => project.status === "COMPLETED").length;
    const delayedProjects = contractor.projects.filter((project) => project.status === "DELAYED").length;
    const ongoingProjects = contractor.projects.filter(
      (project) => project.status !== "COMPLETED" && project.status !== "DELAYED"
    ).length;

    return {
      id: contractor.id,
      companyName: contractor.companyName,
      cacNumber: contractor.cacNumber,
      taxClearance: contractor.taxClearance,
      bvn: contractor.bvn,
      nin: contractor.nin,
      email: contractor.email,
      phone: contractor.phone,
      address: contractor.address,
      directorName: contractor.directorName,
      performanceScore: contractor.performanceScore,
      completedProjects,
      ongoingProjects,
      delayedProjects,
      isVerified: contractor.isVerified,
      verificationStatus: contractor.verificationStatus,
      createdAt: contractor.createdAt,
    };
  });
}

export async function getContractorDetailData(contractorId: string) {
  const contractor = await prisma.contractor.findUnique({
    where: { id: contractorId },
    include: {
      projects: {
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          title: true,
          status: true,
          completionPercentage: true,
          budget: true,
          lga: true,
          ministry: true,
        },
      },
    },
  });

  if (!contractor) {
    return null;
  }

  return {
    ...contractor,
    projects: contractor.projects.map((project) => ({
      ...project,
      budget: decimalToNumber(project.budget),
    })),
  };
}

export async function getProjectsData() {
  const projects = await prisma.project.findMany({
    include: {
      contractor: {
        select: {
          companyName: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return projects.map((project) => ({
    id: project.id,
    title: project.title,
    description: project.description,
    ministry: project.ministry,
    lga: project.lga,
    location: project.location,
    budget: decimalToNumber(project.budget),
    fundingSource: project.fundingSource,
    startDate: project.startDate,
    endDate: project.endDate,
    status: project.status,
    completionPercentage: project.completionPercentage,
    contractorId: project.contractorId ?? undefined,
    contractorName: project.contractor?.companyName ?? undefined,
    createdById: project.createdById,
    approvedById: project.approvedById ?? undefined,
    alertLevel: project.alertLevel,
    inspectionStatus: project.inspectionStatus ?? undefined,
    latitude: project.latitude ?? undefined,
    longitude: project.longitude ?? undefined,
    tags: project.tags,
    createdAt: project.createdAt,
    updatedAt: project.updatedAt,
    releasedFunds: decimalToNumber(project.releasedFunds),
    spentFunds: decimalToNumber(project.spentFunds),
  }));
}

export async function getProjectDetailData(projectId: string) {
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: {
      contractor: {
        select: {
          companyName: true,
        },
      },
      alerts: {
        orderBy: { createdAt: "desc" },
      },
      progressReports: {
        orderBy: { reportDate: "desc" },
        take: 6,
        include: {
          submittedBy: {
            select: {
              name: true,
            },
          },
          contractor: {
            select: {
              companyName: true,
            },
          },
        },
      },
    },
  });

  if (!project) {
    return null;
  }

  const progressReports = project.progressReports.length > 0
    ? project.progressReports.map((report) => normalizeProgressReport(
        project,
        {
          id: report.id,
          reportDate: report.reportDate,
          percentageComplete: report.percentageComplete,
          description: report.description,
          imageUrls: report.imageUrls,
          videoUrls: report.videoUrls,
          latitude: report.latitude ?? undefined,
          longitude: report.longitude ?? undefined,
          submittedByName: report.submittedBy.name,
          contractorName: report.contractor?.companyName ?? undefined,
          reviewStatus: report.reviewStatus,
          aiEstimatedCompletion: report.aiEstimatedCompletion ?? undefined,
          aiWorkSpeed: report.aiWorkSpeed ?? undefined,
          aiDaysToComplete: report.aiDaysToComplete ?? undefined,
          aiAnomalyDetected: report.aiAnomalyDetected ?? undefined,
          aiAnomalyDescription: report.aiAnomalyDescription ?? undefined,
          aiConfidenceScore: report.aiConfidenceScore ?? undefined,
          createdAt: report.createdAt,
        }
      ))
    : mockProgressReports
        .filter((report) => report.projectId === projectId)
        .map((report) => normalizeProgressReport(
          project,
          {
            id: report.id,
            reportDate: report.reportDate,
            percentageComplete: report.percentageComplete,
            description: report.description,
            imageUrls: report.imageUrls,
            videoUrls: report.videoUrls,
            latitude: report.latitude ?? undefined,
            longitude: report.longitude ?? undefined,
            submittedByName: report.submittedByName,
            contractorName: undefined,
            reviewStatus: report.status,
            aiEstimatedCompletion: report.aiAnalysis?.estimatedCompletion,
            aiWorkSpeed: report.aiAnalysis?.workSpeed,
            aiDaysToComplete: report.aiAnalysis?.estimatedDaysToComplete,
            aiAnomalyDetected: report.aiAnalysis?.anomaliesDetected,
            aiAnomalyDescription: report.aiAnalysis?.anomalyDescription,
            aiConfidenceScore: report.aiAnalysis?.confidenceScore,
            createdAt: report.createdAt,
          }
        ));

  return {
    id: project.id,
    title: project.title,
    description: project.description,
    ministry: project.ministry,
    lga: project.lga,
    location: project.location,
    budget: decimalToNumber(project.budget),
    releasedFunds: decimalToNumber(project.releasedFunds),
    spentFunds: decimalToNumber(project.spentFunds),
    fundingSource: project.fundingSource,
    startDate: project.startDate,
    endDate: project.endDate,
    status: project.status as ProjectStatus,
    completionPercentage: project.completionPercentage,
    contractorName: project.contractor?.companyName ?? undefined,
    alertLevel: project.alertLevel as AlertLevel,
    inspectionStatus: project.inspectionStatus ?? undefined,
    latitude: project.latitude ?? undefined,
    longitude: project.longitude ?? undefined,
    alerts: project.alerts.map((alert) => ({
      id: alert.id,
      message: alert.message,
      level: alert.level as AlertLevel,
      daysOverdue: alert.daysOverdue ?? undefined,
      createdAt: alert.createdAt,
    })),
    progressReports,
  };
}

export async function getAdminDashboardData() {
  const [users, contractors, projects, auditLogs] = await Promise.all([
    prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        ministry: true,
        lga: true,
        isActive: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
    getContractorsData(),
    prisma.project.count(),
    prisma.auditLog.findMany({
      include: {
        user: {
          select: {
            name: true,
            role: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
  ]);

  const userCounts = await prisma.user.groupBy({
    by: ["isActive", "isVerified"],
    _count: { _all: true },
  });

  const totalUsers = userCounts.reduce((sum, row) => sum + row._count._all, 0);
  const activeUsers = userCounts.filter((row) => row.isActive).reduce((sum, row) => sum + row._count._all, 0);
  const pendingUsers = userCounts.filter((row) => !row.isVerified).reduce((sum, row) => sum + row._count._all, 0);
  const suspendedUsers = userCounts.filter((row) => !row.isActive).reduce((sum, row) => sum + row._count._all, 0);

  return {
    stats: {
      totalUsers,
      activeUsers,
      pendingUsers,
      suspendedUsers,
      totalProjects: projects,
      verifiedContractors: contractors.filter((contractor) => contractor.isVerified).length,
      pendingContractors: contractors.filter((contractor) => contractor.verificationStatus === "PENDING").length,
      auditLogsToday: auditLogs.filter((log) => {
        const today = new Date();
        return log.createdAt.toDateString() === today.toDateString();
      }).length,
    },
    users,
    contractors,
    auditLogs: auditLogs.map((log) => ({
      id: log.id,
      userName: log.user.name,
      userRole: log.user.role as UserRole,
      action: log.action,
      resourceType: log.resourceType,
      details: log.details,
      ipAddress: log.ipAddress,
      createdAt: log.createdAt,
    })),
  };
}

export async function getDashboardStatsData() {
  const [projects, contractors, budgetAgg] = await Promise.all([
    prisma.project.findMany({
      select: {
        status: true,
        alertLevel: true,
      },
    }),
    prisma.contractor.findMany({
      select: {
        performanceScore: true,
      },
    }),
    prisma.project.aggregate({
      _sum: {
        budget: true,
        spentFunds: true,
      },
    }),
  ]);

  const delayedProjects = projects.filter((project) => project.status === "DELAYED").length;
  const suspendedProjects = projects.filter((project) => project.status === "SUSPENDED").length;
  const completedProjects = projects.filter((project) => project.status === "COMPLETED").length;
  const ongoingProjects = projects.filter((project) => project.status === "ONGOING").length;
  const abandonedProjects = projects.filter((project) => project.alertLevel === "FLASHING_RED").length;

  return {
    totalProjects: projects.length,
    ongoingProjects,
    completedProjects,
    delayedProjects,
    suspendedProjects,
    abandonedProjects,
    totalBudget: decimalToNumber(budgetAgg._sum.budget),
    utilizedBudget: decimalToNumber(budgetAgg._sum.spentFunds),
    redAlerts: projects.filter(
      (project) => project.alertLevel === "RED" || project.alertLevel === "FLASHING_RED"
    ).length,
    yellowAlerts: projects.filter((project) => project.alertLevel === "YELLOW").length,
    totalContractors: contractors.length,
    avgContractorScore: contractors.length
      ? Math.round(contractors.reduce((sum, contractor) => sum + contractor.performanceScore, 0) / contractors.length)
      : 0,
  };
}

export async function getAuditLogsData() {
  const logs = await prisma.auditLog.findMany({
    include: {
      user: {
        select: {
          name: true,
          role: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return logs.map((log) => ({
    id: log.id,
    userId: log.userId,
    userName: log.user.name,
    userRole: log.user.role,
    action: log.action,
    resourceType: log.resourceType,
    resourceId: log.resourceId,
    details: log.details,
    ipAddress: log.ipAddress,
    createdAt: log.createdAt,
  }));
}

export async function getGovernorMapData() {
  const projects = await prisma.project.findMany({
    where: {
      latitude: { not: null },
      longitude: { not: null },
    },
    include: {
      contractor: {
        select: {
          companyName: true,
        },
      },
      progressReports: {
        orderBy: { reportDate: "desc" },
        take: 1,
        include: {
          submittedBy: {
            select: {
              name: true,
            },
          },
          contractor: {
            select: {
              companyName: true,
            },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return projects.map((project) => {
    const latestReport = project.progressReports[0]
      ? normalizeProgressReport(project, {
          id: project.progressReports[0].id,
          reportDate: project.progressReports[0].reportDate,
          percentageComplete: project.progressReports[0].percentageComplete,
          description: project.progressReports[0].description,
          imageUrls: project.progressReports[0].imageUrls,
          videoUrls: project.progressReports[0].videoUrls,
          latitude: project.progressReports[0].latitude ?? undefined,
          longitude: project.progressReports[0].longitude ?? undefined,
          submittedByName: project.progressReports[0].submittedBy.name,
          contractorName: project.progressReports[0].contractor?.companyName ?? undefined,
          reviewStatus: project.progressReports[0].reviewStatus,
          aiEstimatedCompletion: project.progressReports[0].aiEstimatedCompletion ?? undefined,
          aiWorkSpeed: project.progressReports[0].aiWorkSpeed ?? undefined,
          aiDaysToComplete: project.progressReports[0].aiDaysToComplete ?? undefined,
          aiAnomalyDetected: project.progressReports[0].aiAnomalyDetected ?? undefined,
          aiAnomalyDescription: project.progressReports[0].aiAnomalyDescription ?? undefined,
          aiConfidenceScore: project.progressReports[0].aiConfidenceScore ?? undefined,
          createdAt: project.progressReports[0].createdAt,
        })
      : undefined;

    return {
      id: project.id,
      title: project.title,
      ministry: project.ministry,
      lga: project.lga,
      status: project.status,
      alertLevel: project.alertLevel,
      completionPercentage: project.completionPercentage,
      latitude: project.latitude ?? undefined,
      longitude: project.longitude ?? undefined,
      contractorName: project.contractor?.companyName ?? undefined,
      latestReport,
    };
  });
}