import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2022-11-15", // always set a valid API version
  appInfo: {
    name: "Get Me A Chai",
    version: "0.1.0",
  },
});
