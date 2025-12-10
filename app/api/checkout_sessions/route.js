import { stripe } from "../../lib/stripe.js";

export async function POST(req) {
  try {
    const { creator, amount,from_username,msg } = await req.json();

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: { name: `Support ${creator}` },
            unit_amount: amount * 100, // Stripe expects cents
          },
          quantity: 1,
        },
      ],
      payment_intent_data:{
        metadata:{
          to_username:creator,
          from_username,
          msg,
        },
      },
      // NEW: redirect URL returned by Stripe
      success_url: `${process.env.URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.URL}/cancel`,
    });

    // ✅ Send the checkout URL to frontend
    return new Response(JSON.stringify({ url: session.url}), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Stripe checkout session error:", err);
    return new Response(JSON.stringify({ error: err.message }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }
}
