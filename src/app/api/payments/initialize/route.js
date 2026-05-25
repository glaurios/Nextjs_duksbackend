import connectDB from "@/lib/db";

import {
  initializePayment,
} from "@/controllers/paymentController";

import {
  authMiddleware,
} from "@/middleware/authMiddleware";

// ================= INITIALIZE PAYMENT =================
export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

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
        await initializePayment(mockReq, mockRes);
      });
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message: "Server Error",
      },
      {
        status: 500,
      }
    );
  }
}