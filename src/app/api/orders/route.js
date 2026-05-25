import connectDB from "@/lib/db";

import {
  getUserOrders,
  getAllOrders,
} from "@/controllers/orderController";

import {
  authMiddleware,
} from "@/middleware/authMiddleware";

// ================= GET ORDERS =================
export async function GET(req) {
  try {
    await connectDB();

    return await new Promise((resolve) => {
      const authHeader = req.headers.get("authorization");

      const mockReq = {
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
        // admin gets all orders
        if (mockReq.user?.isAdmin) {
          await getAllOrders(mockReq, mockRes);
        } else {
          await getUserOrders(mockReq, mockRes);
        }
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