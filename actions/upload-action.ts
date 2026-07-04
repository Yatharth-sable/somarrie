"use server";
import type { ClientUploadedFileData } from "uploadthing/types";
import { fetchAndExtractPdfText } from "@/lib/langchain";
import { generateSummaryFromGemini } from "@/lib/geminiai";
import { getDbConnection } from "@/lib/db";
import { formatFileNameAsTitle } from "@/utils/format-utils";
import { revalidatePath } from "next/cache";
import { auth } from "@clerk/nextjs/server";
import { isUserSubscribed } from "@/utils/checkSubscription";

interface PdfSummaryType {
  userId: string;
  fileUrl: string;
  summary: string;
  title: string;
  fileName: string;
}
interface StorePdfSummaryType {
  fileUrl: string;
  summary: string;
  title: string;
  fileName: string;
}
export async function generatePdfSummary(
  
  uploadResponse: ClientUploadedFileData<{
    userId: string;
    file: {
      url: string;
      name: string;
    };
  }>[],
) {
  if (!uploadResponse) {
    return {
      success: false,
      message: "File upload Failed",
      data: null,
    };
  }

  

  const {
    serverData: {
      userId,
      file: { url: pdfUrl, name: filename },
    },
  } = uploadResponse[0];
const subscribed = await isUserSubscribed(userId);

if (!subscribed) {
  return {
    success: false,
    message: "Please purchase a PRO subscription.",
    data: null,
  };
}
  if (!pdfUrl) {
    return {
      success: false,
      message: "File upload Failed",
      data: null,
    };
  }

  try {
    const pdftext = await fetchAndExtractPdfText(pdfUrl); //  yha pr pdfurl diya uploadthing se langchain me upload kiya for extracting the text/

    console.log(pdftext.substring(0, 300)); // First 300 characters
    console.log("After LangChain");

    const summary = await generateSummaryFromGemini(pdftext);

    if (!summary) {
      return {
        success: false,
        message: "Failed to generate summary",
      };
    }

    const formatedfileName = formatFileNameAsTitle(filename);

    return {
      success: true,
      message: "Summary generated successfully",
      data: {
        title: formatedfileName,
        summary,
      },
    };
  } catch (err) {
    console.error("Error in generatePdfSummary:", err);
    return {
      success: false,
      message: err instanceof Error ? err.message : "File upload Failed",
      data: null,
    };
  }
}

async function savedPdfSummary({
  userId,
  fileUrl,
  summary,
  title,
  fileName,
}: PdfSummaryType) {
  try {
    const sql = await getDbConnection();

  const [savedSummary]  =  await sql `INSERT INTO pdf_summaries (
    user_id,
    original_file_url,
    summary_text,
    status,
    title,
    file_name
)
VALUES (
${userId},
${fileUrl},
${summary},
${"completed"},
${title},
${fileName}
   
)RETURNING id,summary_text;`;
// return savedPdfSummary;
return savedSummary;
  } catch (err) {
    console.error("Error Saving Pdf summary", err);
    throw err;
  }   
}

export async function storePdfSummaryAction({
  fileUrl,
  summary,
  title,
  fileName,
}: StorePdfSummaryType) {
  // User is logged in and has a userID
  // save pdf summary

  let savedSummary: any;

  try {

    const { userId } = await auth();
    
    if (!userId) {
      return {
        success: false,
        message: "User not found",
      };
    }
    savedSummary = await savedPdfSummary({
      userId,
      fileUrl,
      summary,
      title,
      fileName,
    });
    if (!savedSummary) {
      return {
        success: false,
        message: "Failed to save PDF summary, please try again...",
      };
    }
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Error Saving the PDF summary",
    };
  }
  // Revalidate our cache
  revalidatePath(`/summaries/${savedSummary.id}`);
  return {
    success: true,
    message: "PDf summary saved successfully",
    data:{
      id:savedSummary.id,
    }
  };
}


// Save PDF
//       │
//       ▼
// INSERT INTO database
//       │
//       ▼
// revalidatePath("/summaries/123")
//       │
//       ▼
// Next.js cache remove
//       │
//       ▼
// Next visit → Fresh data from database