"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Card from "../components/Card";
import Button from "../components/Button";

export default function SuccessContent() {
    const params = useSearchParams();
    const sessionId = params.get("session_id");

    useEffect(() => {
        async function processPayment() {
            if (!sessionId) {
                window.location.href = "/";
                return;
            }

            try {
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
                    // Add a small delay so user sees the success message/spinner
                    setTimeout(() => {
                        window.location.href = `/${data.to_username}`;
                    }, 1000);
                } else {
                    window.location.href = `/`;
                }
            } catch (e) {
                console.error(e);
                window.location.href = "/";
            }
        }
        processPayment();
    }, [sessionId]);

    return (
        <div className="min-h-[70vh] flex items-center justify-center px-4">
            <Card className="p-12 flex flex-col items-center justify-center text-center max-w-lg w-full">
                <div className="w-20 h-20 mb-6 relative">
                    <div className="absolute inset-0 rounded-full border-4 border-violet-500/20 animate-ping"></div>
                    <div className="absolute inset-0 rounded-full border-4 border-violet-500/30 border-t-violet-400 animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-2xl">⚡</span>
                    </div>
                </div>

                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400 mb-2">
                    Payment Successful!
                </h1>
                <p className="text-gray-400 mb-8">
                    Verifying your contribution and redirecting you back to the creator...
                </p>

                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 animate-progress"></div>
                </div>

                {/* Fallback button if redirect fails */}
                <Link href="/" className="mt-8 text-sm text-gray-500 hover:text-white transition-colors">
                    Stuck? Click here to return home
                </Link>
            </Card>
        </div>
    );
}
