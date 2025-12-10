import User from "@/models/User.js";
import { connectDB } from "@/app/lib/db";
import { NextResponse } from "next/server";

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const query = searchParams.get("query");

        if (!query) {
            return NextResponse.json({ success: false, error: "No query provided" });
        }

        await connectDB();

        // Find users where username matches regex (case insensitive)
        // Limit to 5 results for dropdown
        const users = await User.find({
            username: { $regex: query, $options: "i" }
        }).select("username profilePic name").limit(5);

        return NextResponse.json({ success: true, users });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message });
    }
}
