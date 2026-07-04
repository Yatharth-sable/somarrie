import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { updateSubscriptionStatus } from "@/utils/subscription";

// webhook route 

export async function POST(req: NextRequest) {
  try {
    const body = await req.text();

    const signature = req.headers.get("x-razorpay-signature");

    if (!signature) {
      return NextResponse.json(
        { error: "Signature missing" },
        { status: 400 }
      );
    }

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET!)
      .update(body)
      .digest("hex");

    if (expectedSignature !== signature) {
      return NextResponse.json(
        { error: "Invalid Signature" },
        { status: 400 }
      );
    }

    const event = JSON.parse(body);
    switch (event.event) {
  case "subscription.activated": {
    const subscriptionId =
      event.payload.subscription.entity.id;

    await updateSubscriptionStatus(
      subscriptionId,
      "active"
    );

    break;
  }

  case "subscription.cancelled": {
    const subscriptionId =
      event.payload.subscription.entity.id;

    await updateSubscriptionStatus(
      subscriptionId,
      "cancelled"
    );

    break;
  }
}

console.log(JSON.stringify(event, null, 2));

    return NextResponse.json({
      success: true,
    });
    
  } catch (err) {
    console.error(err);

    return NextResponse.json(
      {
        error: "Webhook Failed",
      },
      {
        status: 500,
      }
    );
  }
}