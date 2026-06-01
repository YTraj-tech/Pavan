import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import Donor from "@/lib/models/Donor";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();

    const donor = await Donor.create(body);
    return NextResponse.json(
      { success: true, data: donor },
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

    const query: Record<string, unknown> = { available: true };
    if (bloodType) query.bloodType = bloodType;
    if (city) query.city = { $regex: city, $options: "i" };

    const donors = await Donor.find(query).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: donors });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Server error";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
