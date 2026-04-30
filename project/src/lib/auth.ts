import bcrypt from "bcryptjs";
import jwt, { JwtPayload } from "jsonwebtoken";
import { NextRequest } from "next/server";

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = "8h";
export const TOKEN_COOKIE_NAME = "token";
export const TOKEN_MAX_AGE = 60 * 60 * 8;

if (!JWT_SECRET) {
  throw new Error("Missing JWT_SECRET environment variable");
}

export type TokenPayload = {
  userId: string;
  role: string;
  email: string;
  name?: string;
};

export const hashPassword = async (password: string): Promise<string> => {
  return bcrypt.hash(password, 10);
};

export const comparePassword = async (
  password: string,
  hash: string
): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};

export const signToken = (payload: TokenPayload): string => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

export const verifyToken = (token: string): TokenPayload | null => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    if (!decoded || typeof decoded === "string") {
      return null;
    }

    return {
      userId: decoded.userId as string,
      role: decoded.role as string,
      email: decoded.email as string,
      name: decoded.name as string | undefined,
    };
  } catch {
    return null;
  }
};

export const getTokenFromRequest = (req: NextRequest): string => {
  return req.cookies.get(TOKEN_COOKIE_NAME)?.value ?? "";
};

export const getUserFromRequest = (
  req: NextRequest
): TokenPayload | null => {
  const token = getTokenFromRequest(req);
  if (!token) return null;
  return verifyToken(token);
};

export const getTokenCookieOptions = () => ({
  httpOnly: true,
  path: "/",
  maxAge: TOKEN_MAX_AGE,
});
