import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/db";
import User from "@/lib/models/User";

export async function GET(req: Request) {
  try {
    await connectDB();

    // Get token from cookies
    const token = req.headers
      .get("cookie")
      ?.split("; ")
      .find(c => c.startsWith("token="))
      ?.split("=")[1];

    if (!token) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET!
    ) as { id: string };

    // Fetch user
    const user = await User.findById(decoded.id).select(
      "email isVerified createdAt"
    );

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // Return only safe fields
    return NextResponse.json({
      id: user._id,
      email: user.email,
      isVerified: user.isVerified,
      createdAt: user.createdAt,
    });

  } catch (error) {
    console.error("ME ROUTE ERROR:", error);
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }
}
