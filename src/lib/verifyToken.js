import jwt from "jsonwebtoken";
import User from "@/models/user";

export async function verifyAuth(req) {
  try {
    const authHeader = req.headers.get("authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return {
        success: false,
        status: 401,
        message: "No token provided",
      };
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    const user = await User.findById(decoded.id)
      .select("-passwordHash");

    if (!user) {
      return {
        success: false,
        status: 404,
        message: "User not found",
      };
    }

    return {
      success: true,
      user,
    };

  } catch (error) {
    console.error(error);

    return {
      success: false,
      status: 401,
      message: "Invalid or expired token",
    };
  }
}