import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import BloodRequest from "@/lib/models/BloodRequest";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();

    const request = await BloodRequest.create(body);
    return NextResponse.json(
      { success: true, data: request },
      { status: 201 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Server error";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const bloodType = searchParams.get("bloodType");
    const city = searchParams.get("city");
    const urgency = searchParams.get("urgency");

    const query: Record<string, unknown> = { status: "open" };
    if (bloodType) query.bloodType = bloodType;
    if (city) query.city = { $regex: city, $options: "i" };
    if (urgency) query.urgency = urgency;

    const requests = await BloodRequest.find(query).sort({
      urgency: -1,
      createdAt: -1,
    });
    return NextResponse.json({ success: true, data: requests });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Server error";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
