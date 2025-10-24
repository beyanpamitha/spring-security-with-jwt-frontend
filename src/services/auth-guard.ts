import { jwtDecode } from "jwt-decode";
import type { JwtPayload } from "jwt-decode";

type MyJwtPayload = JwtPayload & {
  role?: string[]; // extend with your custom field
};

export const getUserRole = (): string[] | null => {
  const token = localStorage.getItem("jwtToken");
  if (!token) return [];

  try {
    const decoded: MyJwtPayload = jwtDecode(token);
    return decoded.role || [];
  } catch (error) {
    return [];
  }
};
