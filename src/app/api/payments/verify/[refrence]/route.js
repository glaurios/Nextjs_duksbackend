import connectDB from "@/lib/db";

import {
  verifyPayment,
} from "@/controllers/paymentController";

// ================= VERIFY PAYMENT =================
export async function GET(req, context) {
  try {
    await connectDB();

    const params = await context.params;

    return await new Promise((resolve) => {
      const mockReq = {
        params: {
          reference: params.reference,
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

        redirect(url) {
          resolve(Response.redirect(url));
        },
      };

      verifyPayment(mockReq, mockRes);
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message: "Verification Error",
      },
      {
        status: 500,
      }
    );
  }
}