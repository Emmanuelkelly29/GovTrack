import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const baseSchema = z.object({
  selectedRole: z.enum(["GOVERNMENT_OFFICIAL", "CONTRACTOR", "AUDITOR", "LGA_OFFICER"]),
  fullName: z.string().min(3),
  username: z.string().min(3).max(30).regex(/^[a-zA-Z0-9_]+$/),
  email: z.string().email(),
  phone: z.string().min(7),
  nin: z.string().min(11).max(20),
  password: z.string().min(8),
  confirmPassword: z.string().min(8),
  ministry: z.string().optional().default(""),
  lga: z.string().optional().default(""),
  officialRole: z.string().optional().default(""),
  companyName: z.string().optional().default(""),
  cacNumber: z.string().optional().default(""),
  bvn: z.string().optional().default(""),
  taxClearance: z.string().optional().default(""),
  directorName: z.string().optional().default(""),
  companyAddress: z.string().optional().default(""),
});

const registerSchema = baseSchema.superRefine((data, ctx) => {
  if (data.password !== data.confirmPassword) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["confirmPassword"],
      message: "Passwords do not match",
    });
  }

  if (data.selectedRole === "GOVERNMENT_OFFICIAL") {
    if (!data.officialRole || !["GOVERNOR_PA", "COMMISSIONER", "COMMISSIONER_PA"].includes(data.officialRole)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["officialRole"],
        message: "Choose a valid official role",
      });
    }

    if (!data.ministry) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["ministry"],
        message: "Ministry is required for government officials",
      });
    }
  }

  if (data.selectedRole === "LGA_OFFICER" && !data.lga) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["lga"],
      message: "LGA assignment is required",
    });
  }

  if (data.selectedRole === "CONTRACTOR") {
    for (const field of ["companyName", "cacNumber", "bvn", "taxClearance", "directorName", "companyAddress"]) {
      if (!data[field as keyof typeof data]) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: [field],
          message: `${field} is required for contractor registration`,
        });
      }
    }
  }
});

function mapRole(input: z.infer<typeof registerSchema>) {
  if (input.selectedRole === "GOVERNMENT_OFFICIAL") {
    return input.officialRole as "GOVERNOR_PA" | "COMMISSIONER" | "COMMISSIONER_PA";
  }

  return input.selectedRole;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = registerSchema.parse(body);

    const [existingEmail, existingUsername, existingNin] = await Promise.all([
      prisma.user.findUnique({ where: { email: data.email }, select: { id: true } }),
      prisma.user.findUnique({ where: { username: data.username }, select: { id: true } }),
      prisma.user.findUnique({ where: { nin: data.nin }, select: { id: true } }),
    ]);

    if (existingEmail) {
      return NextResponse.json({ success: false, error: "Email is already registered" }, { status: 409 });
    }

    if (existingUsername) {
      return NextResponse.json({ success: false, error: "Username is already taken" }, { status: 409 });
    }

    if (existingNin) {
      return NextResponse.json({ success: false, error: "NIN is already registered" }, { status: 409 });
    }

    if (data.selectedRole === "CONTRACTOR") {
      const [existingCompanyEmail, existingCac, existingBvn] = await Promise.all([
        prisma.contractor.findUnique({ where: { email: data.email }, select: { id: true } }),
        prisma.contractor.findUnique({ where: { cacNumber: data.cacNumber }, select: { id: true } }),
        prisma.contractor.findUnique({ where: { bvn: data.bvn }, select: { id: true } }),
      ]);

      if (existingCompanyEmail || existingCac || existingBvn) {
        return NextResponse.json(
          { success: false, error: "Contractor profile already exists with this email, CAC number, or BVN" },
          { status: 409 }
        );
      }
    }

    const passwordHash = await bcrypt.hash(data.password, 10);
    const role = mapRole(data);

    const createdUser = await prisma.$transaction(async (transaction) => {
      const user = await transaction.user.create({
        data: {
          name: data.fullName,
          username: data.username,
          email: data.email,
          phone: data.phone,
          nin: data.nin,
          password: passwordHash,
          role,
          ministry: data.ministry || null,
          lga: data.lga || null,
          isVerified: false,
          isActive: false,
        },
      });

      if (data.selectedRole === "CONTRACTOR") {
        await transaction.contractor.create({
          data: {
            companyName: data.companyName,
            cacNumber: data.cacNumber,
            taxClearance: data.taxClearance,
            bvn: data.bvn,
            nin: data.nin,
            email: data.email,
            phone: data.phone,
            address: data.companyAddress,
            directorName: data.directorName,
            performanceScore: 50,
            isVerified: false,
            verificationStatus: "PENDING",
          },
        });
      }

      await transaction.auditLog.create({
        data: {
          userId: user.id,
          action: "REGISTERED",
          resourceType: "USER",
          resourceId: user.id,
          details: `${user.name} submitted a registration request for ${role}`,
          ipAddress: "127.0.0.1",
        },
      });

      return user;
    });

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully. Your account is pending approval.",
      data: {
        id: createdUser.id,
        email: createdUser.email,
        role: createdUser.role,
      },
    }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: error.issues[0]?.message ?? "Invalid registration data" },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: false, error: "Failed to submit registration request" }, { status: 500 });
  }
}