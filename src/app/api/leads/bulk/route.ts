import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    console.log("New Bulk Order Inquiry:", data);

    return NextResponse.json({
      success: true,
      message: "Bulk order quotation request logged.",
      leadId: `BULK-${Date.now().toString().slice(-6)}`,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to record bulk lead" },
      { status: 500 }
    );
  }
}
