import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { getUserFromRequest, hashPassword } from "@/lib/auth";
import { validation } from "@/lib/validation";
import { User } from "@/lib/models/user";

function requireUser(req: NextRequest) {
  const user = getUserFromRequest(req);
  if (!user) {
    throw new Error("Unauthorized");
  }
  return user;
}

export async function GET(req: NextRequest) {
  try {
    const user = requireUser(req);
    await connectDB();

    if (user.role === "super-admin") {
      const users = await User.find({ role: "user" }).select("-password");
      return NextResponse.json(users.map((target) => ({
        id: target._id.toString(),
        name: target.name,
        email: target.email,
        phone: target.phone,
        createdByAdminId: target.createdByAdminId,
      })));
    }

    if (user.role === "admin") {
      const users = await User.find({ role: "user", createdByAdminId: user.userId }).select("-password");
      return NextResponse.json(users.map((target) => ({
        id: target._id.toString(),
        name: target.name,
        email: target.email,
        phone: target.phone,
        createdByAdminId: target.createdByAdminId,
      })));
    }

    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  } catch (error) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = requireUser(req);
    const body = await req.json();
    const { name, email, phone, password, createdByAdminId } = body ?? {};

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

    let ownerAdminId = createdByAdminId;
    if (user.role === "admin") {
      ownerAdminId = user.userId;
    }

    if (user.role === "super-admin" && !ownerAdminId) {
      return NextResponse.json({ error: "createdByAdminId is required" }, { status: 400 });
    }

    await connectDB();
    const passwordHash = await hashPassword(password);
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return NextResponse.json({ error: "Email already in use" }, { status: 409 });
    }

    const newUser = await User.create({
      name,
      email: email.toLowerCase(),
      phone,
      passwordHash,
      role: "user",
      createdByAdminId: ownerAdminId,
    });

    return NextResponse.json({ id: newUser._id.toString() }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const user = requireUser(req);
    const body = await req.json();
    const { id, name, email, phone } = body ?? {};
    if (!id || !name || !email || !phone) {
      return NextResponse.json({ error: "Missing user data" }, { status: 400 });
    }

    await connectDB();
    const existing = await User.findOne({ _id: id, role: "user" });
    if (!existing) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (user.role === "admin" && existing.createdByAdminId !== user.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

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
    const user = requireUser(req);
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "User id required" }, { status: 400 });
    }

    await connectDB();
    const existing = await User.findOne({ _id: id, role: "user" });
    if (!existing) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (user.role === "admin" && existing.createdByAdminId !== user.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    await User.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }
}

