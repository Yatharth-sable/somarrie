"use client";

import Link from "next/link";
import { Upload } from "lucide-react";

export default function UploadPdfButton() {
  return (
    <Link
    
  href="/upload"
  className="
    inline-flex
    justify-center
    w-fit
    items-center
    gap-4
    rounded-full
    bg-gradient-to-r from-gray-800 via-pink-700 to-rose-400
    px-9 py-5
    text-2xl font-bold text-white
    shadow-md
    transition-all
    hover:-translate-y-0.5
    hover:shadow-lg
  "
>
  <Upload className="h-4 w-4" />
  Upload PDF
</Link>
  );
}