import connectDB from "@/lib/db";
import {
  getAllDrinks,
  addDrink,
} from "@/controllers/drinkController";

import {
  authMiddleware,
  isAdmin,
} from "@/middleware/authMiddleware";

// ================= GET ALL DRINKS =================
export async function GET() {
  try {
    await connectDB();

    return await new Promise((resolve) => {
      const mockReq = {};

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

      getAllDrinks(mockReq, mockRes);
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

// ================= ADD DRINK (ADMIN) =================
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
        isAdmin(mockReq, mockRes, async () => {
          await addDrink(mockReq, mockRes);
        });
      });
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