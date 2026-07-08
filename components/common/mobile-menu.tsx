"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import NavLink from "./navLink";
import { Show, UserButton } from "@clerk/nextjs";
import Link from "next/link";

export default function MobileMenu({ buyPlanNode, isSubscribed }: { buyPlanNode: React.ReactNode, isSubscribed: boolean }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button & UserButton */}
      <div className="flex items-center gap-2 lg:hidden">
        <Show when="signed-in">
          <UserButton />
        </Show>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t lg:hidden flex flex-col p-4 gap-4 animate-in slide-in-from-top-2">
          {!isSubscribed && (
            <NavLink href="/#pricing" onClick={() => setIsOpen(false)}>
              Pricing
            </NavLink>
          )}
          
          <Show when="signed-in">
            <NavLink href="/dashboard" onClick={() => setIsOpen(false)}>
              Your Summaries
            </NavLink>
            <NavLink href="/upload" onClick={() => setIsOpen(false)}>
              Upload a PDF
            </NavLink>
            <div className="pt-2 pb-2 flex justify-start">
              {buyPlanNode}
            </div>
          </Show>

          <Show when="signed-out">
            <NavLink href="/sign-in" onClick={() => setIsOpen(false)}>
              Sign In
            </NavLink>
          </Show>
        </div>
      )}
    </>
  );
}
