"use client";

import { forwardRef } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { cn } from "@/lib/utils";
import { Loader } from "lucide-react";

interface uploadFormInputProps {
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
}

export const UploadFromInput = forwardRef<
  HTMLFormElement,
  uploadFormInputProps
>(({ onSubmit, isLoading }, ref) => {

  return (
    <div>
      <form ref={ref} onSubmit={onSubmit} className=" flex flex-col gap-6 ">

        <div className="flex justify-end items-center gap-1.5 "></div>

        <Input
          id="file"
          name="file"
          accept="application/pdf"
          required
          className={cn(isLoading && "opacity-50 cursor-not-allowed")}
          type="file"
          disabled={isLoading}
        />
        <Button disabled={isLoading}>
          {isLoading ? (
            <Loader className="mr-2 h-4 w-4 animate-spin">Processing...</Loader>
          ) : (
            "Upload Your PDf"
          )}
        </Button>
      </form>
    </div>
  );
});

UploadFromInput.displayName = "UploadFromInput";

export default UploadFromInput;


// Interface → Props ka contract define karta hai.
// useRef → DOM element ka reference store karta hai.
// forwardRef → Parent ka ref child ke DOM tak pahuchata hai.
// ClientUploadedFileData → UploadThing response ka type hai.
// Destructuring → Nested object se values nikalne ka shortcut hai.
// LangChain → PDF read aur text extract karta hai.
// Gemini → Extracted text ka summary generate karta hai.