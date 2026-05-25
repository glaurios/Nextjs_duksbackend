import cloudinary from "@/lib/cloudinary";

// ================= UPLOAD IMAGE TO CLOUDINARY =================
const uploadToCloudinary = async (file) => {
  try {
    const bytes = await file.arrayBuffer();

    const buffer = Buffer.from(bytes);

    return new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: "drinkshop_uploads",
          },
          (error, result) => {
            if (error) {
              reject(error);
            } else {
              resolve(result);
            }
          }
        )
        .end(buffer);
    });
  } catch (error) {
    throw error;
  }
};

export default uploadToCloudinary;