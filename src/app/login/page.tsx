"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { ShieldCheck, User, Zap } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await login(email, password);
    if (!res.success) {
      setError(res.error || "Invalid credentials");
      setLoading(false);
    } else {
      router.push("/");
      router.refresh();
    }
  };

  const handleQuickDemo = (type: "admin" | "user") => {
    if (type === "admin") {
      setEmail("admin@codec.com");
      setPassword("admin123");
    } else {
      setEmail("alex@codec.com");
      setPassword("user123");
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="bg-white rounded-lg shadow-md border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[420px]">
        {/* Left Column: Pranav Electronics Brand */}
        <div className="md:col-span-5 bg-gradient-to-br from-blue-900 to-blue-800 text-white p-8 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-[#fbbf24] text-slate-900 flex items-center justify-center font-bold">
                ⚡
              </div>
              <span className="font-extrabold text-base tracking-tight">PRANAV ELECTRONICS</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight">Welcome Back</h2>
            <p className="text-slate-300 text-xs leading-relaxed">
              Sign in to manage your cart, track orders, or access the store inventory admin dashboard.
            </p>
          </div>
          <div className="text-[11px] text-blue-200">
            <span className="text-[#fbbf24] font-bold">College Mini-Project</span> • Secure Auth & Payments
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="md:col-span-7 p-8 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            {/* Quick Demo Pre-fill Buttons */}
            <div className="p-3 bg-blue-50/70 border border-blue-100 rounded text-xs space-y-1.5">
              <span className="font-bold text-blue-800 block text-[11px] uppercase tracking-wide">
                1-Click Quick Demo Sign-In:
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickDemo("admin")}
                  className="py-1 px-2 bg-purple-50 text-purple-700 hover:bg-purple-100 rounded font-bold border border-purple-200 text-xs flex items-center justify-center gap-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Store Admin</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickDemo("user")}
                  className="py-1 px-2 bg-white text-blue-700 hover:bg-slate-50 rounded font-bold border border-blue-300 text-xs flex items-center justify-center gap-1 shadow-xs"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Customer Demo</span>
                </button>
              </div>
            </div>

            {error && (
              <div className="p-2.5 bg-red-50 text-red-600 text-xs font-semibold rounded border border-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@codec.com"
                  className="w-full px-3 py-2 border border-slate-300 rounded focus:border-blue-700 text-xs focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 border border-slate-300 rounded focus:border-blue-700 text-xs focus:outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-extrabold text-xs uppercase rounded shadow-xs transition"
              >
                {loading ? "Authenticating..." : "Sign In"}
              </button>
            </form>
          </div>

          <p className="text-center text-xs text-slate-500">
            Need an account?{" "}
            <Link href="/register" className="font-bold text-blue-700 hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
