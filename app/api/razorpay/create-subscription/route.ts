import { NextRequest, NextResponse } from "next/server";
import { razorpay } from "@/lib/razorpay";
import { auth } from "@clerk/nextjs/server";
import { createSubscription } from "@/utils/subscription";


export async function POST(req: NextRequest) {
  try {
    const { plan } = await req.json();

    const { userId } = await auth();
    
    if(!userId){
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",  
        },{
          status: 401,
        }
      )
    }

    let planId = "";

  
    if (plan === "BASIC") {
      planId = process.env.RAZORPAY_BASIC_PLAN_ID!;
    
    } else if (plan === "PRO") {
      planId = process.env.RAZORPAY_PRO_PLAN_ID!;
    } else {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid Plan",
        },
        {
          status: 400,
        }
      );
    }



    const subscription = await razorpay.subscriptions.create({
        plan_id:planId,
        total_count:12,
        customer_notify:1
    })

    await createSubscription({
      userId,
      subscriptionId: subscription.id,
      plan,
      status: subscription.status,
    });

    return NextResponse.json({
      success: true,
      subscriptionId: subscription.id,
      key: process.env.RAZORPAY_KEY_ID,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      {
        status: 500,
      }
    );
  }
}