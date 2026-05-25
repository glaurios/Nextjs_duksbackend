import { logout } from "@/controllers/authController";

export async function POST() {
  return Response.json({
    message: "Logout successful",
  });
}