// import { getDbConnection } from "./db";
// // import Stripe from "stripe";
// // import { createOrUpdateUser } from "@/lib/db/users";

// export async function handleCheckoutSessionCompleted({
//   session,
//   stripe,
// }: {
//   session: Stripe.Checkout.Session;
//   stripe: Stripe;
// }) {
//   try {
//     console.log("Checkout session completed", session);

//     // Get customer id from checkout session
//     const customerId = session.customer as string;

//     // Retrieve customer details
//     const customer = await stripe.customers.retrieve(customerId);

//     // Retrieve line items to get the purchased price
//     const lineItems = await stripe.checkout.sessions.listLineItems(session.id, {
//       expand: ["data.price"],
//     });

//     const priceId = lineItems.data[0]?.price?.id;

//     // Make sure customer exists
//     if ("email" in customer && customer.email && priceId) {
//       const { email, name } = customer;

//       await createOrUpdateUser({
//         email,
//         fullName: name ?? "",
//         customerId,
//         priceId,
//         status: "active",
//       });

//       console.log("User updated successfully");
//     } else {
//       console.log("Customer email or priceId missing");
//     }
//   } catch (error) {
//     console.error("Error handling checkout.session.completed:", error);
//   }
// }
// async function createOrUpdateUser({
//   email,
//   fullName,
//   customerId,
//   priceId,
//   status,
// }: {
//   email: string;
//   fullName: string;
//   customerId: string;
//   priceId: string;
//   status: string;
// }) {
//   try {
//     const sql = await getDbConnection();
//     const user = await sql`SELECT * FROM users WHERE email=${email} `;

//     if (user.length === 0) {
//       await sql`INSERT INTO users(email,full_name,customer_id,price_id,status) VALUES (${email},${fullName} ,${customerId},${priceId},${status})`;
//     }
//   } catch (error) {}
// }

// export async function createPayment({
//   session,
//   priceId,
//   userEmail,
// }: {
//   session: Stripe.Checkout.Session;
//   priceId: string;
//   userEmail: string;
// }) {
//   try {
//     const sql = await getDbConnection();

//     const { amount_total, id, customer_email, status, currency } = session;

//     await sql`
//       INSERT INTO payments (
//         amount,
//         status,
//         stripe_payment_id,
//         price_id,
//         user_email,
//         currency
//       )
//       VALUES (
//         ${amount_total},
//         ${status},
//         ${id},
//         ${priceId},
//         ${userEmail},
//         ${currency}
//       )
//     `;

//     console.log("Payment created successfully");
//   } catch (error) {
//     console.error("Error creating payment", error);
//     throw error;
//   }
// }
