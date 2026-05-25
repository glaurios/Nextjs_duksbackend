import connectDB from "@/lib/db";

import {
  getDrinkById,
  updateDrink,
  deleteDrink,
} from "@/controllers/drinkController";

import {
  authMiddleware,
  isAdmin,
} from "@/middleware/authMiddleware";

// ================= GET SINGLE DRINK =================
export async function GET(req, context) {
  try {
    await connectDB();

    const params = await context.params;

    return await new Promise((resolve) => {
      const mockReq = {
        params: {
          id: params.id,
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

      getDrinkById(mockReq, mockRes);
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

// ================= UPDATE DRINK =================
export async function PUT(req, context) {
  try {
    await connectDB();

    const params = await context.params;

    const body = await req.json();

    return await new Promise((resolve) => {
      const authHeader = req.headers.get("authorization");

      const mockReq = {
        body,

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
        isAdmin(mockReq, mockRes, async () => {
          await updateDrink(mockReq, mockRes);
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

// ================= DELETE DRINK =================
export async function DELETE(req, context) {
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
        isAdmin(mockReq, mockRes, async () => {
          await deleteDrink(mockReq, mockRes);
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