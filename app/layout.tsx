import type { Metadata } from "next";
import { Source_Sans_3 as FontSans, Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const fontSans = FontSans({
  variable:'--font-sans',
  subsets:['latin'],
  weight:['200','300','400','500','600','700','800','900']
})

export const metadata: Metadata = {
  title: "Sommarie-Ai that helps summarize PDf",
  description: "Save hours of Reading time by Using Sommarie",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
    <html lang="en">
      <body className={fontSans.className}>
        <div className="relative flex min-h-screen flex-col w-full">
        <Header  ></Header>   
        <main className="flex-1">  {children}</main>
        <Footer ></Footer>
        </div>
       <Toaster></Toaster>
      </body>
    </html>
    </ClerkProvider>
  );
}