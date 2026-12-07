import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    // Log the custom B2B inquiry
    console.log("New Custom Gifting Inquiry Received:", data);

    return NextResponse.json({
      success: true,
      message: "Your bespoke corporate gifting request has been securely registered.",
      leadId: `LEAD-${Date.now().toString().slice(-6)}`,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to record inquiry" },
      { status: 500 }
    );
  }
}
