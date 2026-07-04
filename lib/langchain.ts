import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";

export async function fetchAndExtractPdfText(fileUrl: string) {
  console.log("Step 1: Starting fetch");
  console.log("URL:", fileUrl);

  const response = await fetch(fileUrl);

  console.log("Step 2: Fetch completed");
  console.log("Status:", response.status);

  if (!response.ok) {
    throw new Error("Failed to fetch PDF");
  }

  const blob = await response.blob();
  console.log("Step 3: Blob created");

  const arrayBuffer = await blob.arrayBuffer();
  console.log("Step 4: ArrayBuffer created");

  const loader = new PDFLoader(new Blob([arrayBuffer]));
  console.log("Step 5: PDFLoader created");

  const docs = await loader.load();
  console.log("Step 6: PDF loaded");
  console.log("Pages:", docs.length);

  return docs.map((doc) => doc.pageContent).join("\n");
}