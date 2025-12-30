import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/lib/models/User";

export async function POST(req: Request) {
  try {
    await connectDB();

    const { email, otp } = await req.json();

    const user = await User.findOne({ email });

    if (!user || user.otp !== otp)
      return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });

    if (user.otpExpiry < new Date())
      return NextResponse.json({ error: "OTP expired" }, { status: 400 });

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpiry = undefined;

    await user.save();

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "OTP verification failed" },
      { status: 500 }
    );
  }
}
