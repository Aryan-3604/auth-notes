import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";

const NoteSchema = new mongoose.Schema({
  userId: String,
  title: String,
  content: String,
  createdAt: { type: Date, default: Date.now }
});

const Note =
  mongoose.models.Note || mongoose.model("Note", NoteSchema);

// 🔐 Extract user from token
function getUserId(req: Request) {
  try {
    const token = req.headers
      .get("cookie")
      ?.split("; ")
      .find(c => c.startsWith("token="))
      ?.split("=")[1];

    if (!token) return null;

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
    return decoded.id;
  } catch {
    return null;
  }
}

// ✅ GET NOTES
export async function GET(req: Request) {
  try {
    await connectDB();

    const userId = getUserId(req);
    if (!userId)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const notes = await Note.find({ userId }).sort({ createdAt: -1 });
    return NextResponse.json(notes);
  } catch (error) {
    console.error("GET NOTES ERROR:", error);
    return NextResponse.json(
      { error: "Failed to fetch notes" },
      { status: 500 }
    );
  }
}

// ✅ CREATE NOTE
export async function POST(req: Request) {
  try {
    await connectDB();

    const userId = getUserId(req);
    if (!userId)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { title, content } = await req.json();

    const note = await Note.create({
      userId,
      title,
      content
    });

    return NextResponse.json(note);
  } catch (error) {
    console.error("CREATE NOTE ERROR:", error);
    return NextResponse.json(
      { error: "Failed to create note" },
      { status: 500 }
    );
  }
}

// ✅ UPDATE NOTE
export async function PUT(req: Request) {
  try {
    await connectDB();

    const userId = getUserId(req);
    if (!userId)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id, title, content } = await req.json();

    const updated = await Note.findOneAndUpdate(
      { _id: id, userId },
      { title, content },
      { new: true }
    );

    return NextResponse.json(updated);
  } catch (error) {
    console.error("UPDATE NOTE ERROR:", error);
    return NextResponse.json(
      { error: "Failed to update note" },
      { status: 500 }
    );
  }
}

// ✅ DELETE NOTE
export async function DELETE(req: Request) {
  try {
    await connectDB();

    const userId = getUserId(req);
    if (!userId)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await req.json();

    await Note.deleteOne({ _id: id, userId });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE NOTE ERROR:", error);
    return NextResponse.json(
      { error: "Failed to delete note" },
      { status: 500 }
    );
  }
}
