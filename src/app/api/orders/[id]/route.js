import connectDB from "@/lib/db";

import {
  getOrderById,
} from "@/controllers/orderController";

import {
  authMiddleware,
} from "@/middleware/authMiddleware";

// ================= GET SINGLE ORDER =================
export async function GET(req, context) {
  try {
    await connectDB();

    const params = await context.params;

    return await new Promise((resolve) => {
      const authHeader = req.headers.get("authorization");

      const mockReq = {
        params: {
          id: params.id,
        },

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
        await getOrderById(mockReq, mockRes);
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