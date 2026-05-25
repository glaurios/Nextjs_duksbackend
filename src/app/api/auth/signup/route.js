import { signup } from "@/controllers/authController";
import connectDB from "@/lib/db";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    return await new Promise((resolve) => {
      const mockReq = {
        body,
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

      signup(mockReq, mockRes);
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        message: "Server Error",
      },
      {
        status: 500,
      }
    );
  }
}