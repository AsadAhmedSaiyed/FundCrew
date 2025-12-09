"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

export default function Success() {
  const params = useSearchParams();
  const sessionId = params.get("session_id");

  useEffect(() => {
    async function processPayment() {
      if (!sessionId) {
        window.location.href = "/";
        return;
      }

      const res = await fetch("api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          oid: `OID_${Date.now()}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        window.location.href = `/${data.to_username}`;
      } else {
        // fallback if something goes wrong
        window.location.href = `/`;
      }
    }
    processPayment();
  }, []);

  return (
    <div className="p-8 text-center">
      Processing payment... Redirecting to creator page.
    </div>
  );
}
