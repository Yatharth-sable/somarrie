import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { MotionDiv, MotionSection } from "../common/motion-wrapper";

export default function HeroSection() {
  return (
    <MotionSection
    // variants={containerVariants}
    initial="hidden"
    animate="visible"
    className="container mx-auto flex flex-col z-0 items-center justify-center py-16 sm:py-20 lg:pb-28 max-w-7xl transition-all animate-in lg:px-12 max-w-7xl ">
      <div className="">
        <MotionDiv className="relative p-[1px] flex items-center justify-center overflow-hidden rounded-full bg-linear-to-r from-rose-200 via-red-500 to-rose-800 animate-linear-x group w-fit">
          <Badge className="relative px-6 py-2 text-base font-medium bg-white rounded-full group-hover:bg-gray-50 transition-colors duration-200">
            <Sparkles className="h-6 w-6 mr-2 text-rose-600 animate-pulse" />
            <p className="text-base w-fit text-rose-600">Powered by AI</p>
          </Badge>
        </MotionDiv>
      </div>
      <h1 className="font-bold py-6 text-center">
        Transform PDFs into{" "}
        <span className="relative inline-block">
          <span className="relative z-10 px-2">concise</span>
          <span
            className="absolute inset-0 bg-rose-200/50 -rotate-2 rounded-lg transform -skew-y-1 "
            aria-hidden="true"
          ></span>
        </span>
        <br />
        summaries
      </h1>
      <h2 className="text-lg sm:text-xl lg:text-2xl text-center px-4 lg:px-0 lg:max-w-4xl text-gray-600 ">
        Get a beautiful summary reel of the document in seconds
      </h2>

      <div>
        <Button
          variant={"link"}
          className="text-white mt-6 text-base sm:text-lg lg:text-xl rounded-full px-8 sm:px-10 lg:px-12 py-6 sm:py-7 lg:py-8 lg:mt-16 bg-linear-to-r from-slate-900 to-rose-500 hover:from-rose-500 hover:to-slate-900 font-bold hover:no-underline transition-all duration-200"
        >
          <Link href="/#pricing" className="flex gap-2 items-center">
            <span className=""> Try Sommarie </span>
            <ArrowRight className="animate-pulse"></ArrowRight>
          </Link>
        </Button>
      </div>
    </MotionSection>
  );
}
