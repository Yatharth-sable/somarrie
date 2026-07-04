import Link from "next/link";
import { FileText } from "lucide-react";
import NavLink from "./navLink";
import { Show, UserButton } from "@clerk/nextjs";
import BuyPlan from "./buy-plan";

export default  function Header() {

  const islogedin = false;
  return (
    <nav className="container flex items-center justify-between py-4 lg:px-8 px-2 mx-auto">
      {/* Logo */}
      <div className="flex lg:flex-1">
        <Link href="/" className="flex items-center gap-1 lg:gap-2 shrink-0">
          <FileText className="w-5 h-5 lg:w-8 lg:h-8 text-gray-900 hover:rotate-12 transition duration-200 ease-in-out" />
          <span className="font-extrabold lg:text-xl text-gray-900">
            Sommaire
          </span>
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="flex lg:justify-center gap-4 lg:gap-12 lg:items-center">
        <NavLink href="/#pricing">Pricing</NavLink>

        {/* <NavLink href="/dashboard">Your Summaries</NavLink> */}
        <Show when="signed-in">
          <NavLink href="/dashboard">Your Summaries</NavLink>
        </Show>
      </div>

      {/* Right Side */}
      <div className="flex lg:justify-end lg:flex-1 gap-2">
        <div className="flex gap-2 items-center">
          <Show when="signed-in">
          <NavLink href="/upload">Upload a PDF </NavLink>
          <BuyPlan></BuyPlan>
            <UserButton></UserButton>
          </Show>
        </div>

        <Show when="signed-out">
          <NavLink href="/sign-in"> Sign In</NavLink>
        </Show>
      </div>
    </nav>
  );
}
