/* eslint-disable @typescript-eslint/no-explicit-any */
import generateKey from "@/lib/genarateKey";
import { v2 as cloudinary, UploadApiResponse } from "cloudinary"; // টাইপ ইম্পোর্ট করুন

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// রিটার্ন টাইপ হিসেবে Promise<UploadApiResponse> যোগ করা ভালো
export const uploadToCloudinary = async (
  file: File
): Promise<UploadApiResponse> => {
  try {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Base64 কনভার্সন
    const fileBase64 = `data:${file.type};base64,${buffer.toString("base64")}`;

    const res = await cloudinary.uploader.upload(fileBase64, {
      public_id: generateKey(),
      resource_type: "auto",
      folder: "sliders", // আপনার স্লাইডারের জন্য একটি ফোল্ডার দিতে পারেন
    });

    return res;
  } catch (error) {
    console.error("Cloudinary upload error:", error);
    throw new Error("Failed to upload image to Cloudinary");
  }
};
