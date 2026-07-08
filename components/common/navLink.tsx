"use client"
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({
  href,
  children,
  classname,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  classname?: string;
  onClick?: () => void;
}) {
  const pathname = usePathname();
  const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "transition-colors text-sm duration-200 text-gray-600 hover:text-rose-500",
        classname,
        isActive && 'text-rose-500'
      )}
    >
      {children}
    </Link>
  );
}
