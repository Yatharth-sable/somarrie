import { Button } from "@/components/ui/button";
import {
  CalendarSearch,
  ChevronLeft,
  Clock,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "../ui/badge";

export default function SummaryHeader({
  title,
  createdAt,
  readingTime,
}: {
  title: string;
  createdAt: string;
  readingTime: number;
}) {
  return (
    <div className="w-full space-y-6 mb-4">
      {/* 🌟 EXTRA WRAPPING DIV: Groups Badges & Back Button into a clean horizontal row */}
      <div className="flex flex-row items-center justify-between gap-4 w-full">
        
        {/* Left Side: Metadata Badges */}
        <div className="flex flex-wrap items-center gap-4">
          <Badge
            className="relative px-4 py-1.5 text-sm font-medium bg-white/80 backdrop-blue-xs rounded-full hover:bg-white/90 transition-all duration-200 shadow-xs hover:shadow-md"
          >
            <Sparkles className="h-4 w-4 mr-1.5 text-rose-500" />
            Ai summary
          </Badge>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarSearch className="h-4 w-4 text-rose-400" />
            {new Date(createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4 text-rose-400" />
            {readingTime} min read
          </div>
        </div>

        {/* Right Side: Back to Dashboard Button */}
        <div className="shrink-0">
          <Link href="/dashboard">
            <Button
              variant="link"
              size="sm"
              className="group flex items-center gap-1 sm:gap-2 hover:bg-white/80 backdrop-blur-xs rounded-full transition-all duration-200 shadow-xs hover:shadow-md border border-rose-100/30 bg-rose-100 px-2 sm:px-3"
            >
              <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4 text-rose-500 transition-transform group-hover:-translate-x-0.5" />
              <span className="text-xs sm:text-sm text-muted-foreground font-medium">
                Back <span className="hidden sm:inline">to Dashboard</span>
              </span>
            </Button>
          </Link>
        </div>

      </div>

      {/* Title sits cleanly by itself below the top control row */}
      <h1 className="text-2xl lg:text-4xl font-bold lg:tracking-tight">
        <span className="bg-linear-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
          {title}
        </span>
      </h1>
    </div>
  );
}