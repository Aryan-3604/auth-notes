"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function VerifyPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const verifyOTP = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "OTP verification failed");
        return;
      }

      router.push("/login");
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center
      bg-linear-to-r from-blue-500 via-indigo-500 to-violet-600">

      {/* Glass Card */}
      <div
        className="
          backdrop-blur-lg bg-white/20 border border-white/30
          p-6 rounded-xl shadow-xl w-80
          animate-fadeIn
        "
      >
        <h2 className="text-xl font-bold mb-4 text-center text-white">
          Verify OTP
        </h2>

        {error && (
          <p className="text-red-300 text-sm mb-3 text-center">
            {error}
          </p>
        )}

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-3 p-2 rounded
            bg-white/80 text-black
            outline-none focus:ring-2 focus:ring-blue-400"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter OTP"
          className="w-full mb-4 p-2 rounded
            bg-white/80 text-black
            outline-none focus:ring-2 focus:ring-blue-400"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <button
          onClick={verifyOTP}
          disabled={loading}
          className={`w-full py-2 rounded text-white transition
            ${
              loading
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </button>
      </div>
    </div>
  );
}
