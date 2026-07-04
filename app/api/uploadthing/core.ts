import { currentUser } from "@clerk/nextjs/server";
import { UploadThingError,} from "uploadthing/server";
import { createUploadthing ,type FileRouter } from "uploadthing/next";
const f = createUploadthing();

export const ourFileRouter = {
  pdfUploader: f({
    pdf: {
      maxFileSize: "32MB",
    },
  })
    .middleware(async ({ req }) => {
      // Get the currently logged-in user
      const user = await currentUser();

      // If no user is logged in, stop the upload
      if (!user) {
        throw new UploadThingError("Unauthorized");
      }
      // Pass data to onUploadComplete
      return {
        userId: user.id,
      };
    })
  .onUploadComplete(async ({ metadata, file }) => {
  console.log("Upload completed for user:", metadata.userId);
  console.log("File URL:", file);
  

  return {
    userId: metadata.userId,
     file: {
      url: file.ufsUrl,   // used ufsUrl instead of deprecated url
      name: file.name,
    },
  };
})
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;


// User uploads file
//         ↓
// middleware()
//         ↓
// Check authentication
//         ↓
// Upload file
//         ↓
// onUploadComplete()
//         ↓
// Save URL in database