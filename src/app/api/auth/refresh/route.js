import { refresh } from "@/controllers/authController";

export async function POST(req) {
  try {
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

      refresh(mockReq, mockRes);
    });

  } catch (error) {
    return Response.json(
      {
        message: error.message,
      },
      {
        status: 500,
      }
    );
  }
}