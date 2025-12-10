import Payment from "@/models/Payment.js";
import { connectDB } from "@/app/lib/db.js";
import { NextResponse } from "next/server";
import { stripe } from "@/app/lib/stripe.js";

export const POST = async (req) => {
  try {
    await connectDB();
    const { sessionId, oid } =
      await req.json();

     if (!sessionId) {
      return NextResponse.json({ error: "Session ID required", status: 400 });
    }  

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (!session || !session.payment_intent) {
      return NextResponse.json({ error: "Invalid session", status: 400 });
    }

    const paymentIntent = await stripe.paymentIntents.retrieve(session.payment_intent);
   

   if (!paymentIntent || paymentIntent.status !== "succeeded") {
      return NextResponse.json({ error: "Payment not completed", status: 400 });
    }

    const newPayment = await Payment.create({
      from_username :paymentIntent.metadata.from_username,
      to_username:paymentIntent.metadata.to_username,
      oid,
      paymentIntentId: paymentIntent.id,
      msg: paymentIntent.metadata.msg,
      amount: paymentIntent.amount_received,
      done: true,
    });
    return NextResponse.json({
        success:true,
        to_username: paymentIntent.metadata.to_username
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
};
