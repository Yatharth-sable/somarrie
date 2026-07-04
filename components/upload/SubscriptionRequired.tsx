"use client";

import Link from "next/link";

export default function SubscriptionRequired() {

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "radial-gradient(circle at 20% 30%, rgba(244, 63, 94, 0.08), transparent 45%), #ffffff",
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        padding: "24px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          maxWidth: 520,
          width: "100%",
        }}
      >
        {/* Eyebrow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            color: "#e11d48",
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          <span aria-hidden="true">✨</span>
          Premium Feature
        </div>

        {/* Heading */}
        <h1
          style={{
            fontSize: 34,
            fontWeight: 800,
            color: "#1f2430",
            margin: "0 0 24px 0",
          }}
        >
          Subscription Required
        </h1>

        {/* Message card */}
        <div
          style={{
            border: "1.5px dashed #f2c9d3",
            background: "#fff8f9",
            borderRadius: 12,
            padding: "20px 28px",
            marginBottom: 28,
            width: "100%",
          }}
        >
          <p
            style={{
              margin: 0,
              color: "#4b5160",
              fontSize: 15,
              lineHeight: 1.6,
            }}
          >
            You need to upgrade to the Basic Plan or the Pro Plan to access
            this feature{" "}
            <span role="img" aria-label="pink heart">
              💗
            </span>
          </p>
        </div>

        {/* CTA button */}
        <Link
        href="/#pricing"
         
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "linear-gradient(135deg, #e11d48, #db2777)",
            color: "#ffffff",
            border: "none",
            borderRadius: 8,
            padding: "12px 22px",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: "0 6px 16px rgba(225, 29, 72, 0.25)",
            transition: "transform 0.15s ease, box-shadow 0.15s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-1px)";
            e.currentTarget.style.boxShadow =
              "0 8px 20px rgba(225, 29, 72, 0.32)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow =
              "0 6px 16px rgba(225, 29, 72, 0.25)";
          }}
        >
          View Pricing Plans
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
};

    