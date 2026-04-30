import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { getUserFromRequest, hashPassword } from "@/lib/auth";
import { validation } from "@/lib/validation";
import { User } from "@/lib/models/user";

async function requireSuperAdmin(req: NextRequest) {
  const user = getUserFromRequest(req);
  if (!user || user.role !== "super-admin") {
    throw new Error("Unauthorized");
  }
  return user;
}

export async function GET(req: NextRequest) {
  try {
    await requireSuperAdmin(req);
    await connectDB();
    const admins = await User.find({ role: "admin" }).select("-password");
    return NextResponse.json(admins.map((admin) => ({
      id: admin._id.toString(),
      name: admin.name,
      email: admin.email,
      phone: admin.phone,
      role: admin.role,
    })));
  } catch (error) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await requireSuperAdmin(req);
    const body = await req.json();
    const { name, email, phone, password } = body ?? {};

    // Validate inputs
    const nameError = validation.name(name);
    const emailError = validation.email(email);
    const phoneError = validation.phone(phone);
    const passwordError = validation.password(password);

    if (nameError || emailError || phoneError || passwordError) {
      return NextResponse.json({
        error: nameError || emailError || phoneError || passwordError,
      }, { status: 400 });
    }

    await connectDB();
    
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return NextResponse.json({ error: "Email already in use" }, { status: 409 });
    }

    const passwordHash = await hashPassword(password);
    const admin = await User.create({
      name,
      email: email.toLowerCase(),
      phone,
      passwordHash,
      role: "admin",
    });

    return NextResponse.json({ id: admin._id.toString() }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    await requireSuperAdmin(req);
    const body = await req.json();
    const { id, name, email, phone } = body ?? {};
    if (!id || !name || !email || !phone) {
      return NextResponse.json({ error: "Missing admin data" }, { status: 400 });
    }

    await connectDB();
    await User.findByIdAndUpdate(
      id,
      { name, email: email.toLowerCase(), phone },
      { new: true }
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await requireSuperAdmin(req);
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Admin id required" }, { status: 400 });
    }

    await connectDB();
    await User.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }
}

