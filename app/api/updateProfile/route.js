import User from "@/models/User.js";
import { connectDB } from "@/app/lib/db.js";
import { NextResponse } from "next/server";
import Payment from "@/models/Payment.js";

export const POST = async (req) => {
  try {
    await connectDB();

    const { newData, oldusername } = await req.json();

    // Step 1 — Get actual user from DB (never trust frontend)
    const existingUser = await User.findOne({ email: newData.email });

    if (!existingUser) {
      return NextResponse.json({ error: "User not found!" }, { status: 404 });
    }

    // Step 2 — Check only if username is changing
    const isChangingUsername = existingUser.username !== newData.username;

    if (isChangingUsername) {
      const taken = await User.findOne({ username: newData.username });
      if (taken) {
        return NextResponse.json(
          { error: "Username already exists!" },
          { status: 400 }
        );
      }
      await Payment.updateMany(
        { to_username: oldusername },
        { to_username: newData.username }
      );
    }

    // Step 3 — Update user (even if username stays same)
    await User.updateOne({ email: newData.email }, newData);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
};
