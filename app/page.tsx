import Image from "next/image";
import { Button } from "@/components/ui/button";
import HeroSection from "@/components/home/hero-section";
import BgGradient from "@/components/common/bg-gradient";
import DemoSection from "@/components/home/demo-section";
import HowItWorks from "@/components/home/how-it-works";
import PricingSection from "@/components/home/pricing-section";
import CTASection from "@/components/home/cta-section";
import { currentUser } from "@clerk/nextjs/server";
import { isUserSubscribed } from "@/utils/checkSubscription";
import UploadPdfButton from "@/components/common/upload-pdf";

export default async function Home() {
    const user = await currentUser();
         const UserId = user?.id;
    
         const subscriptionStatus = await isUserSubscribed(UserId);
    
       
  return (
    <div className="relative w-full ">
      <BgGradient></BgGradient>
      <div className="flex flex-col">
        <HeroSection></HeroSection>
        <DemoSection></DemoSection>
        {!subscriptionStatus ? <PricingSection></PricingSection> : <div className="flex justify-center">  <UploadPdfButton></UploadPdfButton></div>}
      <HowItWorks></HowItWorks>
      <CTASection></CTASection>
      

      </div>
      
    </div>
  );
}
