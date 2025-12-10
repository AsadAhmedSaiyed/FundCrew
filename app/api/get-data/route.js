import Payment from "@/models/Payment.js";
import { connectDB } from "@/app/lib/db.js";
import { NextResponse } from "next/server";
import User from "@/models/User.js";

export const GET = async (req) => {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const username = searchParams.get("username");
    if (!username) {
      return NextResponse.json(
        { success: false, message: "Username missing!" },
        { status: 400 }
      );
    }
    let u = await User.findOne({username});
    let p = await Payment.find({ to_username: username }).sort({ amount: -1 }).limit(10).lean();
    return NextResponse.json({ success: true, payments: p , creator: u}, { status: 200 });
  } catch (e) {
    console.log(e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
};
