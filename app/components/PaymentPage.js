"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Card from "./Card";
import Button from "./Button";


export default function Payment({ username }) {
  const [creator, setCreator] = useState(username);
  const [creatorData, setCreatorData] = useState({});
  const [payments, setPayments] = useState([]);
  const [msg, setMsg] = useState("");
  const [amount, setAmount] = useState(10);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { data: session } = useSession();

  useEffect(() => {
    const getData = async () => {
      try {
        const res = await fetch(`/api/get-data?username=${creator}`);
        const data = await res.json();
        if (data.success) {
          setPayments(data.payments);
          setCreatorData(data.creator);
        } else {
          setError(data.error || "Failed to load data");
        }
      } catch (e) {
        console.error(e);
        setError("Something went wrong.");
      }
    };
    getData();
  }, [creator]);

  const handleCheckout = async () => {
    setLoading(true);
    setError("");
    if (amount <= 0) {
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
          from_username: session?.user?.name || "Anonymous",
          msg,
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.assign(data.url);
      } else {
        setError("Failed to create checkout session");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong.");
    } finally {
      // Don't set loading to false here, as we are redirecting away. 
      // If we stay, we might want to reset it, but for redirect it's better to keep showing spinner.
      if (!window.location.href.includes("checkout.stripe.com")) {
        // Only stop loading if we didn't redirect (e.g. error case or delayed)
        // But logic above assigns url immediately. If failed, it won't redirect.
      }
      // Optimization: only reset loading if error.
      // For this implementation I will reset it only if no URL.
      // Update: 'finally' runs always. I'll move setLoading(false) to error cases.
    }
  };

  // Revised handleCheckout to keep spinner on redirect
  const handleCheckoutRevised = async () => {
    setLoading(true);
    setError("");
    if (amount <= 0) {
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
          from_username: session?.user?.name || "Anonymous",
          msg,
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.assign(data.url);
        // keep loading true
      } else {
        setError("Failed to create checkout session");
        setLoading(false);
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong.");
      setLoading(false);
    }
  };


  return (
    <div className="flex flex-col lg:flex-row gap-8 w-full max-w-6xl mx-auto pt-10 px-4">

      {/* Sidebar / Creator Info */}
      <div className="flex-1 flex flex-col gap-6">
        <Card className="p-8 flex flex-col items-center text-center">
          <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-violet-500/30 mb-4 shadow-xl shadow-violet-500/20 relative group">
            <img
              src={creatorData.profilePic || "/avatar.gif"}
              alt={creator}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <h1 className="text-3xl font-bold mb-1">@{creator}</h1>
          <p className="text-gray-400 mb-4">Let's help {creator} get funded.</p>

          <div className="flex gap-4 text-sm text-gray-500 font-mono">
            <div className="bg-white/5 px-4 py-2 rounded-lg">
              <span className="text-white font-bold block text-lg">{payments.length}</span>
              Supporters
            </div>
            <div className="bg-white/5 px-4 py-2 rounded-lg">
              <span className="text-white font-bold block text-lg">
                ${payments.reduce((a, b) => a + b.amount / 100, 0)}
              </span>
              Raised
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content Area */}
      <div className="flex-[2] flex flex-col gap-8">

        {/* Support Form */}
        <Card className="p-8">
          <h2 className="text-2xl font-bold mb-6">Support this Creator</h2>
          <div className="flex flex-col gap-4">

            <div>
              <label className="block text-sm text-gray-400 mb-2">Amount ($)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors"
                min={1}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Message (Optional)</label>
              <textarea
                placeholder="Say something nice..."
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors resize-none h-24"
              />
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <Button
              variant="primary"
              onClick={handleCheckoutRevised}
              disabled={loading}
              className="w-full !py-4 text-lg mt-2 flex justify-center items-center"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                  <span className="animate-pulse">Processing...</span>
                </div>
              ) : (
                `Pay $${amount}`
              )}
            </Button>
          </div>
        </Card>

        {/* Recent Supporters */}
        <Card className="p-8">
          <h2 className="text-xl font-bold mb-6">Recent Supporters</h2>
          <div className="flex flex-col gap-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar" data-lenis-prevent>
            {payments.length > 0 ? (
              payments.map((p, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-xs font-bold">
                    {p.from_username?.[0]?.toUpperCase() || "A"}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">
                      {p.from_username} <span className="text-gray-400 font-normal">donated</span> <span className="text-green-400">${p.amount / 100}</span>
                    </p>
                    {p.msg && <p className="text-xs text-gray-400 mt-1">"{p.msg}"</p>}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-gray-500 py-10">
                No supporters yet. Be the first!
              </div>
            )}
          </div>
        </Card>

      </div>
    </div>
  );
}
