import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { getUserFromRequest } from "@/lib/auth";
import { validation } from "@/lib/validation";
import { Item } from "@/lib/models/item";

function requireUser(req: NextRequest) {
  const user = getUserFromRequest(req);
  if (!user || user.role !== "user") {
    throw new Error("Unauthorized");
  }
  return user;
}

export async function GET(req: NextRequest) {
  try {
    const user = requireUser(req);
    await connectDB();
    const items = await Item.find({ ownerUserId: user.userId });
    return NextResponse.json(
      items.map((item) => ({
        id: item._id.toString(),
        title: item.title,
        description: item.description,
        status: item.status,
        createdAt: item.createdAt,
        updatedAt: item.updatedAt,
      }))
    );
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = requireUser(req);
    const body = await req.json();
    const { title, description, status } = body ?? {};

    // Validate inputs
    const titleError = validation.title(title);
    const descriptionError = validation.description(description);

    if (titleError || descriptionError) {
      return NextResponse.json({
        error: titleError || descriptionError,
      }, { status: 400 });
    }

    await connectDB();
    await Item.create({
      ownerUserId: user.userId,
      title,
      description,
      status: status ?? "active",
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const user = requireUser(req);
    const body = await req.json();
    const { id, title, description, status } = body ?? {};
    if (!id || !title || !description) {
      return NextResponse.json({ error: "Missing item data" }, { status: 400 });
    }

    await connectDB();
    const existing = await Item.findById(id);
    if (!existing || existing.ownerUserId !== user.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    await Item.findByIdAndUpdate(
      id,
      { title, description, status: status ?? existing.status },
      { new: true }
    );

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const user = requireUser(req);
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Item id required" }, { status: 400 });
    }

    await connectDB();
    const existing = await Item.findById(id);
    if (!existing || existing.ownerUserId !== user.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    await Item.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }
}
