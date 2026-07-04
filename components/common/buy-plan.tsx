import { currentUser } from "@clerk/nextjs/server";
import { Crown } from "lucide-react";
import Link from "next/link";
import  {isUserSubscribed}  from "@/utils/checkSubscription";


export default async function BuyPlan() {
 
     const user = await currentUser();
     const UserId = user?.id;

     const subscriptionStatus = await isUserSubscribed(UserId);

     if(subscriptionStatus){
        return null;
     }


  return (
    <Link
     href="/#pricing"
      className="flex items-center gap-1.5 px-3 py-1 rounded-full
                 bg-pink-50 border border-pink-400 text-gray-900
                 text-xs font-mono shadow-sm
                 hover:bg-pink-100
                 active:scale-95 transition-all duration-150"
    >
      <Crown className="w-3.5 h-3.5 text-yellow-500 fill-yellow-400" />
          Buy a Plan
    </Link>




  );
}