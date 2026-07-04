import { getDbConnection } from "@/lib/db";

type PaymentData = {
  userId: string;
  paymentId: string;
  subscriptionId: string;
  amount: number;
  currency: string;
  status: string;
};

export async function createPayment(data: PaymentData) {
  const sql = await getDbConnection();

  const [payment] = await sql`
    INSERT INTO payments (
      user_id,
      razorpay_payment_id,
      razorpay_subscription_id,
      amount,
      currency,
      status
    )
    VALUES (
      ${data.userId},
      ${data.paymentId},
      ${data.subscriptionId},
      ${data.amount},
      ${data.currency},
      ${data.status}
    )
    RETURNING *;
  `;

  return payment;
}