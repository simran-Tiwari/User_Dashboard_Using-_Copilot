import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { comparePassword, getTokenCookieOptions, signToken } from "@/lib/auth";
import { User } from "@/lib/models/user";

function roleRedirect(role: string) {
  if (role === "super-admin") return "/super-admin";
  if (role === "admin") return "/admin";
  return "/user";
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { email, password } = body ?? {};

  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
  }

  await connectDB();
  const user = await User.findOne({ email: email.toLowerCase() }).lean();

  if (!user || !user.passwordHash) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const validPassword = await comparePassword(password, user.passwordHash);
  if (!validPassword) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const token = signToken({
    userId: user._id.toString(),
    role: user.role,
    email: user.email,
    name: user.name,
  });

  const response = NextResponse.json({
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    },
    redirectTo: roleRedirect(user.role),
  });

  response.cookies.set("token", token, getTokenCookieOptions());

  return response;
}
