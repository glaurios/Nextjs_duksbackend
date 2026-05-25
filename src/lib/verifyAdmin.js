export function verifyAdmin(user) {
  if (!user.isAdmin) {
    return {
      success: false,
      status: 403,
      message: "Admins only",
    };
  }

  return {
    success: true,
  };
}