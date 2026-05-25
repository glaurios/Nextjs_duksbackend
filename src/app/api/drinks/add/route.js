import connectDB from "@/lib/db";
import uploadToCloudinary from "@/lib/uploadToCloudinary";

import { addDrink } from "@/controllers/drinkController";

import {
  authMiddleware,
  isAdmin,
} from "@/middleware/authMiddleware";

// ================= ADD DRINK =================
export async function POST(req) {
  try {
    await connectDB();

    const formData = await req.formData();

    const image = formData.get("image");

    let imageUrl = "";

    // ================= UPLOAD IMAGE =================
    if (image && typeof image === "object") {
      const uploadedImage = await uploadToCloudinary(image);

      imageUrl = uploadedImage.secure_url;
    }

    // ================= PARSE PACKS =================
    let packs = [];

    try {
      packs = JSON.parse(formData.get("packs"));
    } catch (error) {
      packs = [];
    }

    const body = {
      name: formData.get("name"),
      description: formData.get("description"),
      category: formData.get("category"),
      size: formData.get("size"),
      status: formData.get("status"),
      packs,
      imageUrl,
    };

    return await new Promise((resolve) => {
      const authHeader = req.headers.get("authorization");

      const mockReq = {
        body,
        headers: {
          authorization: authHeader,
        },
      };

      const mockRes = {
        status(code) {
          this.statusCode = code;
          return this;
        },

        json(data) {
          resolve(
            Response.json(data, {
              status: this.statusCode || 200,
            })
          );
        },
      };

      authMiddleware(mockReq, mockRes, async () => {
        isAdmin(mockReq, mockRes, async () => {
          await addDrink(mockReq, mockRes);
        });
      });
    });
  } catch (error) {
    console.error("UPLOAD ERROR:", error);

    return Response.json(
      {
        success: false,
        message: "Server Error",
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}