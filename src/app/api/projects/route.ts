import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

function toNumber(value: unknown) {
  if (typeof value === "number") {
    return value;
  }

  if (value && typeof value === "object" && "toNumber" in value && typeof value.toNumber === "function") {
    return value.toNumber();
  }

  return Number(value ?? 0);
}

const createProjectSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  ministry: z.string().min(2),
  lga: z.string().min(2),
  location: z.string().min(2),
  budget: z.coerce.number().positive(),
  fundingSource: z.enum(["STATE_BUDGET", "FEDERAL_GRANT", "DONOR", "PPP", "LOAN"]),
  startDate: z.string(),
  endDate: z.string(),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const status   = searchParams.get("status");
    const lga      = searchParams.get("lga");
    const ministry = searchParams.get("ministry");
    const search   = searchParams.get("search");
    const page     = parseInt(searchParams.get("page") || "1", 10);
    const limit    = parseInt(searchParams.get("limit") || "20", 10);

    const where = {
      ...(status && status !== "ALL" ? { status: status as never } : {}),
      ...(lga ? { lga } : {}),
      ...(ministry ? { ministry: { contains: ministry, mode: "insensitive" as const } } : {}),
      ...(search
        ? {
            OR: [
              { title: { contains: search, mode: "insensitive" as const } },
              { lga: { contains: search, mode: "insensitive" as const } },
              { contractor: { is: { companyName: { contains: search, mode: "insensitive" as const } } } },
            ],
          }
        : {}),
    };

    const [total, projects] = await Promise.all([
      prisma.project.count({ where }),
      prisma.project.findMany({
        where,
        include: {
          contractor: {
            select: {
              companyName: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
    ]);

    const data = projects.map((project) => ({
      id: project.id,
      title: project.title,
      description: project.description,
      ministry: project.ministry,
      lga: project.lga,
      location: project.location,
      budget: toNumber(project.budget),
      releasedFunds: toNumber(project.releasedFunds),
      spentFunds: toNumber(project.spentFunds),
      fundingSource: project.fundingSource,
      startDate: project.startDate,
      endDate: project.endDate,
      status: project.status,
      completionPercentage: project.completionPercentage,
      contractorId: project.contractorId,
      contractorName: project.contractor?.companyName ?? null,
      createdById: project.createdById,
      approvedById: project.approvedById,
      alertLevel: project.alertLevel,
      inspectionStatus: project.inspectionStatus,
      latitude: project.latitude,
      longitude: project.longitude,
      tags: project.tags,
      createdAt: project.createdAt,
      updatedAt: project.updatedAt,
    }));

    return NextResponse.json({
      success: true,
      data,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const payload = createProjectSchema.parse(body);

    const defaultCreator = await prisma.user.findFirst({
      where: { role: "SUPER_ADMIN", isActive: true },
      select: { id: true },
    });

    if (!defaultCreator) {
      return NextResponse.json(
        { success: false, error: "No active administrator found to attach the new project" },
        { status: 400 }
      );
    }

    const project = await prisma.project.create({
      data: {
        title: payload.title,
        description: payload.description,
        ministry: payload.ministry,
        lga: payload.lga,
        location: payload.location,
        budget: payload.budget,
        fundingSource: payload.fundingSource,
        startDate: new Date(payload.startDate),
        endDate: new Date(payload.endDate),
        status: "PROPOSED",
        completionPercentage: 0,
        alertLevel: "GREEN",
        tags: [],
        createdById: defaultCreator.id,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Project proposal created and pending approval",
        data: { id: project.id, title: project.title, status: project.status },
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: error.issues[0]?.message ?? "Invalid project data" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: "Failed to create project" },
      { status: 500 }
    );
  }
}
