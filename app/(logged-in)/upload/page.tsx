import BgGradient from "@/components/common/bg-gradient";
import UploadHeader from "@/components/upload/upload-header";
import UploadForm from "@/components/upload/upload-form";
import SubscriptionRequired from "@/components/upload/SubscriptionRequired";
import { isUserSubscribed } from "@/utils/checkSubscription";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Page() {
  const user = await currentUser();
  const userId = user?.id;

  if (!user) {
    redirect("/sign-in");
  }

  const subscribed = await isUserSubscribed(userId);

 console.log("before subscriptonreqqq 🔥🔥")
   
  if (!subscribed) {
 console.log("after subscriptonreqqq 🔥🔥")

    return <SubscriptionRequired></SubscriptionRequired>;
  } else {
    return (
      <section className="min-h-screen">
        <BgGradient />

        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="flex flex-col justify-center items-center gap-6 text-center">
            <UploadHeader></UploadHeader>
            <UploadForm></UploadForm>
          </div>
        </div>
      </section>
    );
  }
}
