"use client";
import { cn } from "@/lib/utils";
import { ArrowRight, CheckIcon } from "lucide-react";
import Script from "next/script";
import { useState } from "react";
import { useRouter } from "next/navigation";

type PriceType = {
  id: string;
  name: string;
  price: number;
  description: string;
  items: string[];
  paymentLink: string;
  priceId: string;
};

const plans = [
  {
    id: "basic",
    name: "Basic",
    price: 9,
    description: "For occasional use",
    items: ["5 PDF summaries", "Standard Processing speed", "Email support"],
    paymentLink: "",
    priceId: "",
  },
  {
    id: "pro",
    name: "Pro",
    price: 19,
    description: "For professionals and teams",
    items: [
      "Unlimited PDF summaries",
      "Priority Processing",
      "24/7 Priority support",
      "Markdown Export",
    ],
    paymentLink: "",
    priceId: "",
  },
];

const PricingCard = ({
  id,
  name,
  price,
  description,
  items,
  paymentLink,
  priceId,
}: PriceType) => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const handlePayment = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/razorpay/create-subscription", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          plan: id.toUpperCase(),
        }),
      });

      const data = await res.json();

      if (!data.success) {
        alert(data.message);
        return;
      }

      const options = {
        key: data.key,

        subscription_id: data.subscriptionId,

        name: "Somarrie",

        description: `${name} Plan`,

        handler: async function (response: any) {
          console.log(response);

          const res = await fetch("/api/razorpay/save-payments", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_subscription_id: response.razorpay_subscription_id,
              plan: id.toUpperCase(),
            }),
          });

          const data = await res.json();

          if (!data.success) {
            alert("Failed to save payment");
            return;
          }

          alert("Payment Successful");
          router.refresh();
        },

        theme: {
          color: "#E11D48",
        },
      };

      const razorpay = new (window as any).Razorpay(options);

      razorpay.open();
    } catch (err) {
      console.error(err);

      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="relative w-full max-w-lg hover:scale-105 hover:transition-all duration-300">
      <div
        className={cn(
          "relative flex flex-col h-full gap-4 lg:gap-8 z-10 p-8 rounded-xl border-[1px] border-gray-500/20 rounded-2xl",
          id == "pro" && "border-rose-500 gap-5 border-2 ",
        )}
      >
        <div className="flex justify-between items-center gap-4">
          <div>
            <p className="text-lg lg:text-xl font-bold capitalize">{name}</p>
            <p className="text-base-content/80 mt-2">{description}</p>
          </div>
        </div>

        <div className="flex gap-2 ">
          <p className=" text-5xl  tracking-tight font-extrabold ">{price}</p>
          <div className="flex flex-col justify-end mb-[4px]">
            <p className="text-xs uppercase font-semibold "> Rs </p>
            <p className="text-xs">/Month</p>
          </div>
        </div>

        <div className="space-y-2.5 leading-relaxed text-base flex-1">
          {items.map((item, idx) => (
            <li className="flex items-center gap-2" key={idx}>
              <CheckIcon size={18}></CheckIcon>
              <span> {item}</span>
            </li>
          ))}
        </div>

        <div className="space-y-2 flex justify-center w-full">
          <button
            onClick={handlePayment}
            disabled={loading}
            className={cn(
              "w-full rounded-full flex items-center justify-center gap-2 bg-linear-to-r from-rose-800 to-rose-500 hover:from-rose-500 hover:to-rose-800 text-white border-2 py-2",
              id === "pro"
                ? "border-rose-900"
                : "border-rose-100 from-rose-300 to-rose-500",
            )}
          >
            {loading ? "Loading..." : "Buy Now"}
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default async function PricingSection() {

  
  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <section className="relative overflow-hidden " id="pricing">
        <div className="py-12 lg:py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 lg:pt-12">
          <div>
            <h2 className="uppercase font-bold text-xl  text-rose-500 mb-8">
              {" "}
              Pricing{" "}
            </h2>
          </div>
          <div className="relative flex justify-center flex-col lg:flex-row items-center lg:items-stretch gap-8">
            {plans.map((plan) => (
              <PricingCard key={plan.id} {...plan}></PricingCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// <Script src="https://checkout.razorpay.com/v1/checkout.js" /> loads the Razorpay Checkout SDK into the browser, making window.Razorpay available so the application can open the Razorpay payment popup.
