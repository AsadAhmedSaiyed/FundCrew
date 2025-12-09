"use client";
import { useEffect } from "react";
import { useState } from "react";
import { useSession } from "next-auth/react";

export default function Payment({ username }) {

  const [creator, setCreator] = useState(username);
  const [creatorData, setCreatorData] = useState({});
  const [payments, setPayments] = useState([]);
  const [msg, setMsg] = useState("");
  const [amount, setAmount] = useState(100);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { data: session } = useSession();

  useEffect(() => {
    const getData = async () => {
      try {
        const res = await fetch(`/api/get-data?username=${creator}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        const data = await res.json();
        if (data.success) {
          setPayments(data.payments);
          console.log("Data : ",data.creator);
          setCreatorData(data.creator);
        } else {
          console.error("Failed find payments!");
          setError(data);
        }
      } catch (e) {
        console.error(e);
        setError("Something went wrong. Check console for details.");
      }
    };
    getData();
  }, []);

  const handleCheckout = async () => {
    setLoading(true);
    setError("");

    if(amount <=0){
      setError("Amount must be greater than 0!");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/checkout_sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          creator: username,
          amount,
          from_username: session.user.name,
          msg,
        }),
      });

      const data = await res.json();

      if (data.url) {
        // New Stripe 2025 flow: redirect via session URL
        window.location.assign(data.url);
        
      } else {
        setError("Failed to create checkout session");
        console.error("No URL returned from backend:", data);
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="text-white  text-center">
      
      <div className="">
        <img
          width={45}
          className="m-auto"
          height={45}
          src={creatorData.profilePic}
          alt=""
        />
        <p>@{creator}</p>
        <p>Lets help {creator} get a chai</p>
        <p>{payments.length} payments. {creator} has raised ${payments.reduce((a,b)=>a + b.amount/100,0)}</p>
      </div>
      <div className="payment flex gap-3 w-[80%]">
        <div className="supporters m-auto w-1/2 bg-slate-500">
          <h2>Supporters</h2>
          <ul>
            {payments.length > 0 ? (
              payments.map((p, i) => (
                <li key={i} className="flex gap-2 justify-center items-center">
                  <img width={55} src="avatar.gif" alt="" />

                  <span>
                    {p.from_username} donated
                    <span className="font-bold"> ${p.amount / 100} </span>
                    with a message "{p.msg}"
                  </span>
                </li>
              ))
            ) : (
              <p>No supporters yet.</p>
            )}
          </ul>
        </div>
        <div className="max-w-md mx-auto p-8">
          <h1 className="text-2xl font-bold mb-6">Support a Creator</h1>

          <div className="mb-4">
            <label className="block mb-1">Amount ($):</label>
            <input
              required
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="border rounded p-2 w-full"
              min={1}
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1">Message :</label>
            <input
              placeholder="Enter message"
              type="text"
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              className="border rounded p-2 w-full"
              min={1}
            />
          </div>

          {error && <p className="text-red-500 mb-4">{error}</p>}

          <button
            onClick={handleCheckout}
            disabled={loading}
            className="bg-amber-200 text-black px-4 py-2 rounded w-full"
          >
            {loading ? "Redirecting..." : `Support ${creator}`}
          </button>
        </div>
      </div>
    </div>
  );
}
