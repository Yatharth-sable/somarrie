import { getDbConnection } from "@/lib/db";

type SubscriptionData = {
  userId: string;
  subscriptionId: string;
  plan: string;
  status: string;
};

export async function createSubscription(data: SubscriptionData) {
  const sql = await getDbConnection();

  const [subscription] = await sql`
    INSERT INTO subscriptions (
      user_id,
      razorpay_subscription_id,
      plan,
      status
    )
    VALUES (
      ${data.userId},
      ${data.subscriptionId},
      ${data.plan},
      ${data.status}
    )
    RETURNING *;
  `;

  return subscription;
}


export async function updateSubscriptionStatus(
  subscriptionId: string,
  status: string
) {
  const sql = await getDbConnection();

  const [subscription] = await sql`
    UPDATE subscriptions
    SET
      status = ${status},
      updated_at = NOW()
    WHERE razorpay_subscription_id = ${subscriptionId}
    RETURNING *;
  `;

  return subscription;
}