import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { totalAmount, customerEmail, customerName } = body;

    // Simulate creating Razorpay order on the backend securely
    const razorpayOrderId = `order_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    return NextResponse.json({
      success: true,
      orderId: razorpayOrderId,
      amount: totalAmount * 100, // in paise
      currency: "INR",
      keyId: process.env.RAZORPAY_KEY_ID || "rzp_test_samplekey123",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to initialize corporate order payment" },
      { status: 500 }
    );
  }
}
