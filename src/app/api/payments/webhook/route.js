import connectDB from "@/lib/db";

import {
  webhookPayment,
} from "@/controllers/paymentController";

// ================= PAYSTACK WEBHOOK =================
export async function POST(req) {
  try {
    await connectDB();

    // ✅ GET RAW BODY
    const rawBody = await req.text();

    // ✅ PARSE JSON AFTER
    const body = JSON.parse(rawBody);

    const headers = {};

    req.headers.forEach((value, key) => {
      headers[key] = value;
    });

    return await new Promise((resolve) => {
      const mockReq = {
        body,
        rawBody, // ✅ IMPORTANT
        headers,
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

        send(data) {
          resolve(
            new Response(data, {
              status: this.statusCode || 200,
            })
          );
        },
      };

      webhookPayment(mockReq, mockRes);
    });
  } catch (error) {
    console.error("WEBHOOK ERROR:", error);

    return Response.json(
      {
        success: false,
        message: "Webhook Error",
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}