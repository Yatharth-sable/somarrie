import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { createPayment } from "@/utils/payments";

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const {
      razorpay_payment_id,
      razorpay_subscription_id,
      plan,
    } = await req.json();

    await createPayment({
      userId,
      paymentId: razorpay_payment_id,
      subscriptionId: razorpay_subscription_id,
      amount: 0,          // We'll improve this next
      currency: "INR",    // We'll improve this next
      status: "active",
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}