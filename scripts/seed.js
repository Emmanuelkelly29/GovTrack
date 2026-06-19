const bcrypt = require("bcryptjs");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const users = [
  {
    key: "admin",
    name: "Emmanuel Kelikume",
    email: "emmanuelkelly29@gmail.com",
    username: "emmanuelkelly",
    password: "Welcome123!",
    phone: "08031114594",
    nin: "39471826354",
    role: "SUPER_ADMIN",
    isVerified: true,
    isActive: true,
  },
  {
    key: "governor",
    name: "Prince Dapo Abiodun",
    email: "governor@ogunstate.gov.ng",
    username: "governorogun",
    password: "Welcome123!",
    phone: "08030000001",
    nin: "39471826301",
    role: "GOVERNOR",
    isVerified: true,
    isActive: true,
  },
  {
    key: "governorPa",
    name: "Adebayo Olalekan",
    email: "govpa@ogunstate.gov.ng",
    username: "govpaogun",
    password: "Welcome123!",
    phone: "08030000002",
    nin: "39471826302",
    role: "GOVERNOR_PA",
    isVerified: true,
    isActive: true,
  },
  {
    key: "commissionerWorks",
    name: "Engr. Tunde Afolabi",
    email: "works.commissioner@ogunstate.gov.ng",
    username: "workscommissioner",
    password: "Welcome123!",
    phone: "08030000003",
    nin: "39471826303",
    role: "COMMISSIONER",
    ministry: "Ministry of Works & Infrastructure",
    isVerified: true,
    isActive: true,
  },
  {
    key: "commissionerPa",
    name: "Bimpe Adelaja",
    email: "works.pa@ogunstate.gov.ng",
    username: "workspa",
    password: "Welcome123!",
    phone: "08030000004",
    nin: "39471826304",
    role: "COMMISSIONER_PA",
    ministry: "Ministry of Works & Infrastructure",
    isVerified: true,
    isActive: true,
  },
  {
    key: "auditor",
    name: "Mariam Okusanya",
    email: "auditor@ogunstate.gov.ng",
    username: "ogunauditor",
    password: "Welcome123!",
    phone: "08030000005",
    nin: "39471826305",
    role: "AUDITOR",
    ministry: "Ministry of Finance & Budget",
    isVerified: true,
    isActive: true,
  },
  {
    key: "lgaOfficer",
    name: "Seyi Ogunleye",
    email: "lga.sagamu@ogunstate.gov.ng",
    username: "sagamulga",
    password: "Welcome123!",
    phone: "08030000006",
    nin: "39471826306",
    role: "LGA_OFFICER",
    lga: "Sagamu",
    isVerified: true,
    isActive: true,
  },
  {
    key: "contractorLead",
    name: "Chinedu Nwosu",
    email: "chinedu@deltaworks.ng",
    username: "deltaworkslead",
    password: "Welcome123!",
    phone: "08030000007",
    nin: "39471826307",
    role: "CONTRACTOR",
    isVerified: true,
    isActive: true,
  },
  {
    key: "healthCommissioner",
    name: "Dr. Kemi Shonubi",
    email: "health.commissioner@ogunstate.gov.ng",
    username: "healthcommissioner",
    password: "Welcome123!",
    phone: "08030000008",
    nin: "39471826308",
    role: "COMMISSIONER",
    ministry: "Ministry of Health",
    isVerified: true,
    isActive: true,
  },
];

const contractors = [
  {
    key: "deltaWorks",
    companyName: "Delta Works Construction Ltd",
    cacNumber: "RC-1044551",
    taxClearance: "TCC-OGN-2026-1001",
    bvn: "22010000001",
    nin: "51010000001",
    email: "info@deltaworks.ng",
    phone: "08040000001",
    address: "14 Oke-Mosan Road, Abeokuta, Ogun State",
    directorName: "Chinedu Nwosu",
    performanceScore: 88,
    isVerified: true,
    verificationStatus: "APPROVED",
  },
  {
    key: "abcConstruction",
    companyName: "ABC Construction Nigeria",
    cacNumber: "RC-1044552",
    taxClearance: "TCC-OGN-2026-1002",
    bvn: "22010000002",
    nin: "51010000002",
    email: "admin@abcconstruction.ng",
    phone: "08040000002",
    address: "21 Ijebu Ode Road, Ijebu Ode, Ogun State",
    directorName: "Kazeem Bello",
    performanceScore: 73,
    isVerified: true,
    verificationStatus: "APPROVED",
  },
  {
    key: "greenfield",
    companyName: "Greenfield Engineering",
    cacNumber: "RC-1044553",
    taxClearance: "TCC-OGN-2026-1003",
    bvn: "22010000003",
    nin: "51010000003",
    email: "hello@greenfieldeng.ng",
    phone: "08040000003",
    address: "8 Quarry Road, Sagamu, Ogun State",
    directorName: "Funmi Ige",
    performanceScore: 61,
    isVerified: false,
    verificationStatus: "PENDING",
  },
  {
    key: "sunrise",
    companyName: "Sunrise Builders Nigeria",
    cacNumber: "RC-1044554",
    taxClearance: "TCC-OGN-2026-1004",
    bvn: "22010000004",
    nin: "51010000004",
    email: "contact@sunrisebuilders.ng",
    phone: "08040000004",
    address: "5 Ota Industrial Layout, Ota, Ogun State",
    directorName: "Taiwo Adesanya",
    performanceScore: 37,
    isVerified: false,
    verificationStatus: "REJECTED",
  },
];

const projects = [
  {
    title: "Abeokuta-Lagos Expressway Dualisation",
    description: "Dualisation and expansion of the 42km expressway connecting Abeokuta to Lagos with modern road infrastructure.",
    ministry: "Ministry of Works & Infrastructure",
    lga: "Abeokuta South",
    location: "Abeokuta, Ogun State",
    budget: 4500000000,
    releasedFunds: 3200000000,
    spentFunds: 2500000000,
    fundingSource: "STATE_BUDGET",
    startDate: new Date("2025-03-01"),
    endDate: new Date("2026-09-30"),
    status: "ONGOING",
    completionPercentage: 58,
    alertLevel: "GREEN",
    inspectionStatus: "PENDING",
    latitude: 7.1557,
    longitude: 3.3451,
    tags: ["road", "transport", "flagship"],
    contractorKey: "deltaWorks",
    createdByKey: "commissionerWorks",
    approvedByKey: "governor",
  },
  {
    title: "Ijebu Ode General Hospital Expansion",
    description: "Construction of new wards, theatre room, and ICU unit at the Ijebu Ode General Hospital.",
    ministry: "Ministry of Health",
    lga: "Ijebu Ode",
    location: "Ijebu Ode, Ogun State",
    budget: 850000000,
    releasedFunds: 600000000,
    spentFunds: 540000000,
    fundingSource: "FEDERAL_GRANT",
    startDate: new Date("2025-06-01"),
    endDate: new Date("2026-06-19"),
    status: "ONGOING",
    completionPercentage: 74,
    alertLevel: "YELLOW",
    inspectionStatus: "PENDING",
    latitude: 6.8183,
    longitude: 3.92,
    tags: ["health", "hospital"],
    contractorKey: "abcConstruction",
    createdByKey: "healthCommissioner",
    approvedByKey: "governor",
  },
  {
    title: "Ifo-Sagamu Expressway Rehabilitation",
    description: "Full rehabilitation of 28km road with drainage, lighting, and pedestrian walkways.",
    ministry: "Ministry of Works & Infrastructure",
    lga: "Ifo",
    location: "Ifo, Ogun State",
    budget: 2200000000,
    releasedFunds: 1600000000,
    spentFunds: 1200000000,
    fundingSource: "STATE_BUDGET",
    startDate: new Date("2025-01-15"),
    endDate: new Date("2026-05-01"),
    status: "DELAYED",
    completionPercentage: 34,
    alertLevel: "FLASHING_RED",
    inspectionStatus: "FAILED",
    latitude: 6.592,
    longitude: 3.487,
    tags: ["road", "rehabilitation", "critical"],
    contractorKey: "sunrise",
    createdByKey: "commissionerWorks",
    approvedByKey: "governor",
  },
  {
    title: "Sagamu Water Treatment Plant Phase II",
    description: "Expansion of existing water treatment plant with additional processing capacity.",
    ministry: "Ministry of Water Resources",
    lga: "Sagamu",
    location: "Sagamu, Ogun State",
    budget: 3100000000,
    releasedFunds: 1850000000,
    spentFunds: 1450000000,
    fundingSource: "DONOR",
    startDate: new Date("2025-04-01"),
    endDate: new Date("2026-05-20"),
    status: "DELAYED",
    completionPercentage: 49,
    alertLevel: "RED",
    inspectionStatus: "FAILED",
    latitude: 6.8361,
    longitude: 3.6525,
    tags: ["water", "utility"],
    contractorKey: "greenfield",
    createdByKey: "commissionerWorks",
    approvedByKey: "governor",
  },
  {
    title: "Ado-Odo Ota Industrial Zone Road Network",
    description: "Development of internal road network for the industrial zone phase two.",
    ministry: "Ministry of Commerce & Industry",
    lga: "Ado-Odo/Ota",
    location: "Ota, Ogun State",
    budget: 960000000,
    releasedFunds: 400000000,
    spentFunds: 275000000,
    fundingSource: "PPP",
    startDate: new Date("2025-08-01"),
    endDate: new Date("2026-11-30"),
    status: "ONGOING",
    completionPercentage: 28,
    alertLevel: "GREEN",
    inspectionStatus: "PENDING",
    latitude: 6.685,
    longitude: 3.235,
    tags: ["industry", "road"],
    contractorKey: "deltaWorks",
    createdByKey: "commissionerWorks",
    approvedByKey: "governor",
  },
  {
    title: "Odeda Model School Complex",
    description: "Construction of classrooms, ICT lab, and hostel blocks for a modern public school complex.",
    ministry: "Ministry of Education",
    lga: "Odeda",
    location: "Odeda, Ogun State",
    budget: 640000000,
    releasedFunds: 390000000,
    spentFunds: 380000000,
    fundingSource: "STATE_BUDGET",
    startDate: new Date("2025-09-10"),
    endDate: new Date("2026-07-15"),
    status: "ONGOING",
    completionPercentage: 81,
    alertLevel: "YELLOW",
    inspectionStatus: "PENDING",
    latitude: 7.23,
    longitude: 3.53,
    tags: ["education", "school"],
    contractorKey: "abcConstruction",
    createdByKey: "commissionerPa",
    approvedByKey: "governorPa",
  },
];

const alerts = [
  {
    projectTitle: "Ifo-Sagamu Expressway Rehabilitation",
    level: "FLASHING_RED",
    message: "Project is overdue and no credible contractor remediation plan has been received.",
    daysOverdue: 45,
  },
  {
    projectTitle: "Sagamu Water Treatment Plant Phase II",
    level: "RED",
    message: "Quality inspection failed and milestone delivery has slipped past deadline.",
    daysOverdue: 29,
  },
  {
    projectTitle: "Ijebu Ode General Hospital Expansion",
    level: "YELLOW",
    message: "Project is close to deadline and should be monitored daily until final delivery.",
    daysOverdue: 0,
  },
];

const progressReports = [
  {
    projectTitle: "Abeokuta-Lagos Expressway Dualisation",
    submittedByKey: "contractorLead",
    contractorKey: "deltaWorks",
    reportDate: new Date("2026-06-08T09:15:00"),
    percentageComplete: 58,
    description: "Asphalt base course now covers the Abeokuta outbound carriageway. Median drainage channels have been cast over the last 1.8km stretch and culvert reinforcement is complete around Camp junction.",
    imageUrls: ["/report-media/road-asphalt-progress.svg", "/report-media/road-drainage-works.svg"],
    videoUrls: ["/report-media/road-drone-pass.svg"],
    latitude: 7.1557,
    longitude: 3.3451,
    aiEstimatedCompletion: 57,
    aiWorkSpeed: "NORMAL",
    aiDaysToComplete: 89,
    aiAnomalyDetected: false,
    aiConfidenceScore: 0.91,
    reviewStatus: "REVIEWED",
  },
  {
    projectTitle: "Ijebu Ode General Hospital Expansion",
    submittedByKey: "contractorLead",
    contractorKey: "abcConstruction",
    reportDate: new Date("2026-06-14T13:05:00"),
    percentageComplete: 74,
    description: "Ward block roofing is complete, ICU ducting is 90% installed, and theatre floor finishing starts next week. Snag items remain around external ramp alignment.",
    imageUrls: ["/report-media/hospital-ward-block.svg", "/report-media/hospital-icu-fitout.svg"],
    videoUrls: ["/report-media/hospital-walkthrough.svg"],
    latitude: 6.8183,
    longitude: 3.92,
    aiEstimatedCompletion: 72,
    aiWorkSpeed: "NORMAL",
    aiDaysToComplete: 19,
    aiAnomalyDetected: false,
    aiConfidenceScore: 0.9,
    reviewStatus: "PENDING_REVIEW",
  },
  {
    projectTitle: "Ifo-Sagamu Expressway Rehabilitation",
    submittedByKey: "contractorLead",
    contractorKey: "sunrise",
    reportDate: new Date("2026-06-02T16:40:00"),
    percentageComplete: 34,
    description: "Earthworks on the Ifo axis remain incomplete after material delivery slippage. Shoulder compaction failed spot inspection and a revised work plan has been requested.",
    imageUrls: ["/report-media/road-delay-shoulder.svg"],
    videoUrls: ["/report-media/road-delay-walkthrough.svg"],
    latitude: 6.592,
    longitude: 3.487,
    aiEstimatedCompletion: 31,
    aiWorkSpeed: "SLOW",
    aiDaysToComplete: 97,
    aiAnomalyDetected: true,
    aiAnomalyDescription: "Observed paved length is materially below reported progress.",
    aiConfidenceScore: 0.84,
    reviewStatus: "FLAGGED",
  },
  {
    projectTitle: "Odeda Model School Complex",
    submittedByKey: "contractorLead",
    contractorKey: "abcConstruction",
    reportDate: new Date("2026-06-11T11:30:00"),
    percentageComplete: 81,
    description: "Library glazing is installed, classroom interior painting is complete, and hostel tiling is in final finishing. Sports court surfacing remains outstanding.",
    imageUrls: ["/report-media/school-library-finishing.svg", "/report-media/school-classroom-painting.svg"],
    videoUrls: ["/report-media/school-site-flythrough.svg"],
    latitude: 7.23,
    longitude: 3.53,
    aiEstimatedCompletion: 79,
    aiWorkSpeed: "FAST",
    aiDaysToComplete: 13,
    aiAnomalyDetected: false,
    aiConfidenceScore: 0.93,
    reviewStatus: "REVIEWED",
  },
  {
    projectTitle: "Sagamu Water Treatment Plant Phase II",
    submittedByKey: "contractorLead",
    contractorKey: "greenfield",
    reportDate: new Date("2026-06-09T15:20:00"),
    percentageComplete: 49,
    description: "Clarifier tank formwork is complete and raw-water intake piping has been set, but corrosion treatment needs immediate remediation before further mechanical installation continues.",
    imageUrls: ["/report-media/water-plant-clarifier.svg", "/report-media/water-plant-pipework.svg"],
    videoUrls: ["/report-media/water-plant-inspection.svg"],
    latitude: 6.8354,
    longitude: 3.6511,
    aiEstimatedCompletion: 44,
    aiWorkSpeed: "SLOW",
    aiDaysToComplete: 54,
    aiAnomalyDetected: true,
    aiAnomalyDescription: "Mechanical fit-out is behind the reported milestone plan.",
    aiConfidenceScore: 0.88,
    reviewStatus: "FLAGGED",
  },
  {
    projectTitle: "Ado-Odo Ota Industrial Zone Road Network",
    submittedByKey: "contractorLead",
    contractorKey: "deltaWorks",
    reportDate: new Date("2026-06-12T10:45:00"),
    percentageComplete: 28,
    description: "Subgrade preparation now covers the logistics corridor, drainage trenching is 62% complete, and utility duct crossings are being coordinated with industrial tenants.",
    imageUrls: ["/report-media/industrial-road-subgrade.svg", "/report-media/industrial-road-drainage.svg"],
    videoUrls: ["/report-media/industrial-road-survey.svg"],
    latitude: 6.6842,
    longitude: 3.2364,
    aiEstimatedCompletion: 29,
    aiWorkSpeed: "NORMAL",
    aiDaysToComplete: 73,
    aiAnomalyDetected: false,
    aiConfidenceScore: 0.9,
    reviewStatus: "REVIEWED",
  },
];

const auditLogs = [
  {
    userKey: "admin",
    action: "APPROVED",
    resourceType: "USER",
    details: "Approved Emmanuel Kelikume super admin access and completed credential review.",
    ipAddress: "127.0.0.1",
  },
  {
    userKey: "governor",
    action: "APPROVED",
    resourceType: "PROJECT",
    resourceTitle: "Abeokuta-Lagos Expressway Dualisation",
    details: "Governor approved funding release for expressway dualisation milestone two.",
    ipAddress: "127.0.0.1",
  },
  {
    userKey: "auditor",
    action: "FLAGGED",
    resourceType: "PROJECT",
    resourceTitle: "Sagamu Water Treatment Plant Phase II",
    details: "Independent audit flagged quality defects in the treatment plant steelwork.",
    ipAddress: "127.0.0.1",
  },
  {
    userKey: "commissionerWorks",
    action: "UPDATED",
    resourceType: "PROJECT",
    resourceTitle: "Ifo-Sagamu Expressway Rehabilitation",
    details: "Commissioner updated project status to delayed after contractor missed inspection deadline.",
    ipAddress: "127.0.0.1",
  },
];

function contractorProjectStats(allProjects, contractorId) {
  return allProjects.reduce(
    (acc, project) => {
      if (project.contractorId !== contractorId) {
        return acc;
      }
      if (project.status === "COMPLETED") {
        acc.completed += 1;
      } else if (project.status === "DELAYED") {
        acc.delayed += 1;
      } else {
        acc.ongoing += 1;
      }
      return acc;
    },
    { completed: 0, ongoing: 0, delayed: 0 }
  );
}

async function upsertUsers() {
  const userMap = {};

  for (const user of users) {
    const hashedPassword = await bcrypt.hash(user.password, 10);
    const savedUser = await prisma.user.upsert({
      where: { email: user.email },
      update: {
        name: user.name,
        username: user.username,
        password: hashedPassword,
        phone: user.phone,
        nin: user.nin,
        role: user.role,
        ministry: user.ministry ?? null,
        lga: user.lga ?? null,
        isVerified: user.isVerified,
        isActive: user.isActive,
        lastLogin: new Date(),
      },
      create: {
        name: user.name,
        email: user.email,
        username: user.username,
        password: hashedPassword,
        phone: user.phone,
        nin: user.nin,
        role: user.role,
        ministry: user.ministry ?? null,
        lga: user.lga ?? null,
        isVerified: user.isVerified,
        isActive: user.isActive,
        lastLogin: new Date(),
      },
    });
    userMap[user.key] = savedUser;
  }

  return userMap;
}

async function upsertContractors() {
  const contractorMap = {};

  for (const contractor of contractors) {
    const savedContractor = await prisma.contractor.upsert({
      where: { cacNumber: contractor.cacNumber },
      update: {
        companyName: contractor.companyName,
        taxClearance: contractor.taxClearance,
        bvn: contractor.bvn,
        nin: contractor.nin,
        email: contractor.email,
        phone: contractor.phone,
        address: contractor.address,
        directorName: contractor.directorName,
        performanceScore: contractor.performanceScore,
        isVerified: contractor.isVerified,
        verificationStatus: contractor.verificationStatus,
      },
      create: {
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
        isVerified: contractor.isVerified,
        verificationStatus: contractor.verificationStatus,
      },
    });
    contractorMap[contractor.key] = savedContractor;
  }

  return contractorMap;
}

async function upsertProjects(userMap, contractorMap) {
  const projectMap = {};

  for (const project of projects) {
    const existingProject = await prisma.project.findFirst({
      where: { title: project.title },
      select: { id: true },
    });

    const projectData = {
      title: project.title,
      description: project.description,
      ministry: project.ministry,
      lga: project.lga,
      location: project.location,
      budget: project.budget,
      releasedFunds: project.releasedFunds,
      spentFunds: project.spentFunds,
      fundingSource: project.fundingSource,
      startDate: project.startDate,
      endDate: project.endDate,
      status: project.status,
      completionPercentage: project.completionPercentage,
      alertLevel: project.alertLevel,
      inspectionStatus: project.inspectionStatus,
      latitude: project.latitude,
      longitude: project.longitude,
      tags: project.tags,
      contractorId: contractorMap[project.contractorKey]?.id ?? null,
      createdById: userMap[project.createdByKey].id,
      approvedById: userMap[project.approvedByKey]?.id ?? null,
    };

    const savedProject = existingProject
      ? await prisma.project.update({
          where: { id: existingProject.id },
          data: projectData,
        })
      : await prisma.project.create({ data: projectData });

    projectMap[project.title] = savedProject;
  }

  return projectMap;
}

async function seedAlerts(projectMap) {
  for (const alert of alerts) {
    const project = projectMap[alert.projectTitle];
    if (!project) {
      continue;
    }

    const existingAlert = await prisma.alert.findFirst({
      where: {
        projectId: project.id,
        message: alert.message,
      },
      select: { id: true },
    });

    if (existingAlert) {
      await prisma.alert.update({
        where: { id: existingAlert.id },
        data: {
          level: alert.level,
          daysOverdue: alert.daysOverdue,
          isRead: false,
        },
      });
      continue;
    }

    await prisma.alert.create({
      data: {
        projectId: project.id,
        level: alert.level,
        message: alert.message,
        daysOverdue: alert.daysOverdue,
        isRead: false,
      },
    });
  }
}

async function seedAuditLogs(userMap, projectMap) {
  for (const item of auditLogs) {
    const user = userMap[item.userKey];
    const project = item.resourceTitle ? projectMap[item.resourceTitle] : null;

    const existingLog = await prisma.auditLog.findFirst({
      where: {
        userId: user.id,
        action: item.action,
        resourceType: item.resourceType,
        details: item.details,
      },
      select: { id: true },
    });

    if (existingLog) {
      continue;
    }

    await prisma.auditLog.create({
      data: {
        userId: user.id,
        projectId: project?.id ?? null,
        resourceType: item.resourceType,
        resourceId: project?.id ?? user.id,
        action: item.action,
        details: item.details,
        ipAddress: item.ipAddress,
      },
    });
  }
}

async function seedProgressReports(userMap, contractorMap, projectMap) {
  for (const item of progressReports) {
    const project = projectMap[item.projectTitle];
    const submittedBy = userMap[item.submittedByKey];

    if (!project || !submittedBy) {
      continue;
    }

    const existingReport = await prisma.progressReport.findFirst({
      where: {
        projectId: project.id,
        reportDate: item.reportDate,
      },
      select: { id: true },
    });

    const reportData = {
      projectId: project.id,
      contractorId: contractorMap[item.contractorKey]?.id ?? project.contractorId ?? null,
      submittedById: submittedBy.id,
      reportDate: item.reportDate,
      percentageComplete: item.percentageComplete,
      description: item.description,
      imageUrls: item.imageUrls,
      videoUrls: item.videoUrls,
      latitude: item.latitude,
      longitude: item.longitude,
      capturedAt: item.reportDate,
      aiEstimatedCompletion: item.aiEstimatedCompletion,
      aiWorkSpeed: item.aiWorkSpeed,
      aiDaysToComplete: item.aiDaysToComplete,
      aiAnomalyDetected: item.aiAnomalyDetected,
      aiAnomalyDescription: item.aiAnomalyDescription ?? null,
      aiConfidenceScore: item.aiConfidenceScore,
      reviewStatus: item.reviewStatus,
    };

    if (existingReport) {
      await prisma.progressReport.update({
        where: { id: existingReport.id },
        data: reportData,
      });
      continue;
    }

    await prisma.progressReport.create({
      data: reportData,
    });
  }
}

async function syncContractorScores(projectMap, contractorMap) {
  const allProjects = Object.values(projectMap);

  for (const contractor of Object.values(contractorMap)) {
    const stats = contractorProjectStats(allProjects, contractor.id);
    await prisma.contractor.update({
      where: { id: contractor.id },
      data: {
        performanceScore: contractor.performanceScore,
      },
    });

    console.log(
      `${contractor.companyName}: ${stats.completed} completed, ${stats.ongoing} ongoing, ${stats.delayed} delayed`
    );
  }
}

async function main() {
  const userMap = await upsertUsers();
  const contractorMap = await upsertContractors();
  const projectMap = await upsertProjects(userMap, contractorMap);
  await seedAlerts(projectMap);
  await seedProgressReports(userMap, contractorMap, projectMap);
  await seedAuditLogs(userMap, projectMap);
  await syncContractorScores(projectMap, contractorMap);

  console.log(`Seeded ${Object.keys(userMap).length} users`);
  console.log(`Seeded ${Object.keys(contractorMap).length} contractors`);
  console.log(`Seeded ${Object.keys(projectMap).length} projects`);
  console.log(`Seeded ${progressReports.length} progress reports`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });