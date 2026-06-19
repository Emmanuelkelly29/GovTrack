import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { description, category, projectId, evidenceUrls } = body;

    if (!description || !category) {
      return NextResponse.json(
        { success: false, error: "Description and category are required" },
        { status: 400 }
      );
    }

    // Whistleblower reports must never store IP or identifying info
    // In production: create with Prisma
    const report = {
      id: `wb${Date.now()}`,
      description,
      category,
      projectId: projectId || null,
      evidenceUrls: evidenceUrls || [],
      status: "RECEIVED",
      createdAt: new Date().toISOString(),
    };

    // TODO: Send notification to admin via email/SMS

    return NextResponse.json(
      {
        success: true,
        message:
          "Your report has been received anonymously. Your identity is protected. We will investigate within 5 working days.",
        referenceCode: `GT-WB-${Date.now().toString(36).toUpperCase()}`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to submit report" },
      { status: 500 }
    );
  }
}
