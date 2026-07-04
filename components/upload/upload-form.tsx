"use client";

import React, { useRef, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { useUploadThing } from "@/utils/uploadthing";
import UploadInput from "./upload-form-input";
import {
  generatePdfSummary,
  storePdfSummaryAction,
} from "@/actions/upload-action";
import { useRouter } from "next/navigation";

const schema = z.object({
  file: z
    .instanceof(File, { message: "Invalid file" })
    .refine(
      (file) => file.size <= 20 * 1024 * 1024,
      "File size must be less than 20MB",
    )
    .refine(
      (file) =>
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf"),
      "File must be a PDF",
    ),
});

export default function UploadForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const { startUpload } = useUploadThing("pdfUploader", {
    onClientUploadComplete: () => {
      console.log("Upload completed successfully!");
    },

    onUploadBegin: (fileName: string) => {
      console.log("Upload started:", fileName);
    },

    onUploadError: (err) => {
      console.error("Upload error:", err);

      toast.error("Upload failed", {
        description: err.message,
      });
    },
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setIsLoading(true);

      const formData = new FormData(e.currentTarget);
      const file = formData.get("file") as File;  

      // Validate file
      const validatedFields = schema.safeParse({ file }); // zod se file confirm kr rhe hai 

      if (!validatedFields.success) {
        toast.error("Invalid file", {
          description:
            validatedFields.error.flatten().fieldErrors.file?.[0] ??
            "Please select a valid PDF.",
        });
        return;
      }

      toast.message("📁 Uploading PDF", {
        description: "We are uploading your PDF...",
      });

      // Upload PDF
      const resp = await startUpload([file]);

      if (!resp) {
        toast.error("Upload failed", {
          description: "Please try another file.",
        });
        return;
      }

      toast.message("🤖 Processing PDF", {
        description: "Our AI is reading your document...",
      });

      // Generate summary
      const result = await generatePdfSummary(resp);

      const data = result?.data;
      const message = result?.message;

      if (!data) {
        toast.error("Failed to generate summary", {
          description: message ?? "Something went wrong.",
        });
        return;
      }

      let storeResult: any;

      toast.message("💾 Saving Summary", {
        description: "Saving your summary...",
      });

      if (data.summary) {
        storeResult = await storePdfSummaryAction({
          fileUrl: resp[0].serverData.file.url,
          summary: data.summary,
          title: data.title,
          fileName: file.name,
        });

        toast.success("Summary Generated", {
          description: "Your PDF successfully summarized and saved! ✨",
        });
        formRef.current?.reset();
        
        router.push(`/summaries/${storeResult.data.id}`);
      }
    } catch (err) {
      console.error("Unexpected error:", err);

      toast.error("Something went wrong", {
        description:
          err instanceof Error ? err.message : "An unexpected error occurred.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-8">
      <UploadInput
        ref={formRef}
        isLoading={isLoading}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
