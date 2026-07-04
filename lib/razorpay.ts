import Razorpay from "razorpay";

export const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

// Ye file Razorpay ka authenticated client (instance) obj banati hai, jisse backend se Razorpay APIs ko securely call kiya ja sakta hai.