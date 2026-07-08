import Link from "next/link";
import { FileText } from "lucide-react";
import NavLink from "./navLink";
import { Show, UserButton } from "@clerk/nextjs";
import BuyPlan from "./buy-plan";
import MobileMenu from "./mobile-menu";
import { currentUser } from "@clerk/nextjs/server";
import { isUserSubscribed } from "@/utils/checkSubscription";

export default async function Header() {
  const user = await currentUser();
  const userId = user?.id;
  const subscriptionStatus = userId ? await isUserSubscribed(userId) : false;

  return (
    <nav className="container flex flex-wrap items-center justify-between py-4 lg:px-8 px-4 mx-auto relative z-50">
      {/* Logo */}
      <div className="flex lg:flex-1">
        <Link href="/" className="flex items-center gap-1 lg:gap-2 shrink-0">
          <FileText className="w-5 h-5 lg:w-8 lg:h-8 text-gray-900 hover:rotate-12 transition duration-200 ease-in-out" />
          <span className="font-extrabold text-lg lg:text-xl text-gray-900">
            Sommaire
          </span>
        </Link>
      </div>

      {/* Mobile Menu (Client Component) */}
      <MobileMenu buyPlanNode={<BuyPlan />} isSubscribed={subscriptionStatus} />

      {/* Desktop Navigation & Right Side */}
      <div className="hidden lg:flex lg:justify-center gap-12 lg:items-center">
        {!subscriptionStatus && <NavLink href="/#pricing">Pricing</NavLink>}
        <Show when="signed-in">
          <NavLink href="/dashboard">Your Summaries</NavLink>
        </Show>
      </div>

      <div className="hidden lg:flex lg:justify-end lg:flex-1 gap-4 items-center">
        <Show when="signed-in">
          <NavLink href="/upload">Upload a PDF</NavLink>
          <BuyPlan />
          <UserButton />
        </Show>

        <Show when="signed-out">
          <NavLink href="/sign-in">Sign In</NavLink>
        </Show>
      </div>
    </nav>
  );
}
