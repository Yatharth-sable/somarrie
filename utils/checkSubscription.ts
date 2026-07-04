import { getDbConnection } from "@/lib/db";

export async function isUserSubscribed(userId: any) {
  const sql = await getDbConnection();

  const [subscription] = await sql`
    SELECT *
    FROM payments
    WHERE user_id = ${userId}
      AND status = 'active'
    LIMIT 1;
  `;

  return !!subscription;
}


  