# Sommaire

Sommaire is a full-stack AI SaaS application that transforms PDF documents into beautiful, Instagram-reel-style visual summaries. This project was built as part of a 9-hour technical course, demonstrating end-to-end development of a production-ready AI application.

This project was bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## 🚀 Project Overview

This application enables users to upload PDF documents, which are parsed and summarized using advanced AI models. It features a robust dashboard for managing summaries, secure authentication, and a subscription-based model.

## 🛠 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **UI:** React 19, Tailwind CSS v4, ShadCN UI, Framer Motion
- **Authentication:** Clerk
- **Database:** NeonDB (PostgreSQL)
- **File Management:** UploadThing
- **AI Integration:** Gemini AI
- **Payments:** RazorPay
- **Deployment:** Vercel

## ✨ Key Features

- **Automated Summarization:** AI-powered extraction of key insights and points from PDF files.
- **Interactive Viewer:** A visually engaging interface to browse summaries.
- **Subscription Management:** Basic and Pro tiers managed via Stripe webhooks.
- **Secure Authentication:** User accounts, social logins, and account management handled by Clerk.
- **Performance Optimized:** Includes skeleton screens for better UX and SEO-friendly metadata.
- **Responsive Design:** Fully mobile and desktop compatible.
- **Exportability:** Functionality to export summaries in Markdown format.

## 📂 Project Structure Highlights

- `app/` — Contains the main routing and server components.
- `components/` — Reusable UI components (ShadCN, custom widgets).
- `lib/` — Utility functions including AI logic, database configurations, and formatting helpers.
- `middleware.ts` — Handles route protection and authentication flow.

## 💻 Getting Started

1. **Clone the Repository:** [Link to GitHub](https://github.com/vercel/next.js)
2. **Install Dependencies:**
   ```bash
   npm install
   ```
3. **Environment Setup:** Configure your `.env` file with your Clerk, NeonDB, Stripe, and AI API keys.
4. **Run the Development Server:**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## 📚 Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) — learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) — an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) — your feedback and contributions are welcome!

## 🚢 Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.