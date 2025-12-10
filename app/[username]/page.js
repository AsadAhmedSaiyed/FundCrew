import { notFound } from "next/navigation";
import Payment from "../components/PaymentPage.js";
import User from "@/models/User.js";
import { connectDB } from "../lib/db.js";

async function Username({ params }) {
  await connectDB();
  let data = await params;
  let u = await User.findOne({username : data.username});
  if(!u){
     return notFound();
  }

  return <Payment username={data.username}></Payment>;
}

export default Username;
