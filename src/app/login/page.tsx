"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { ShieldCheck, User, Cpu } from "lucide-react";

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
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[480px]">
        {/* Left Column: Brand Showcase */}
        <div className="md:col-span-5 bg-[#111111] text-white p-10 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-tight">PRANAV</span>
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-400">Tech</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">Welcome Back</h2>
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
              Sign in to manage your bag, track orders, or access the store inventory admin hub.
            </p>
          </div>
          <div className="text-sm text-neutral-400">
            <span className="text-white font-semibold">Pranav Tech</span> · Secure Auth &amp; Omnipay
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            {/* Quick Demo Pre-fill Buttons */}
            <div className="p-4 bg-[#f5f5f7] border border-neutral-200 rounded-xl space-y-2">
              <span className="font-semibold text-[#111111] block text-sm uppercase tracking-wider">
                Quick Demo Sign-In
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleQuickDemo("admin")}
                  className="h-11 px-3 bg-white text-[#111111] hover:border-[#111111] rounded-xl font-semibold border border-neutral-300 text-sm flex items-center justify-center gap-2 cursor-pointer transition"
                >
                  <ShieldCheck className="w-5 h-5" />
                  <span>Store Admin</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickDemo("user")}
                  className="h-11 px-3 bg-white text-[#111111] hover:border-[#111111] rounded-xl font-semibold border border-neutral-300 text-sm flex items-center justify-center gap-2 cursor-pointer transition"
                >
                  <User className="w-5 h-5" />
                  <span>Customer Demo</span>
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3.5 bg-red-50 text-red-700 text-sm font-semibold rounded-2xl border border-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-bold text-slate-700 block mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@codec.com"
                  className="w-full h-12 px-4 border border-slate-300 rounded-2xl focus:border-indigo-600 text-sm sm:text-base focus:outline-none transition-colors bg-slate-50"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-slate-700 block mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-12 px-4 border border-slate-300 rounded-2xl focus:border-indigo-600 text-sm sm:text-base focus:outline-none transition-colors bg-slate-50"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm sm:text-base uppercase rounded-2xl shadow-lg shadow-indigo-600/25 transition cursor-pointer"
              >
                {loading ? "Authenticating..." : "Sign In"}
              </button>
            </form>
          </div>

          <p className="text-center text-sm text-slate-500">
            Need an account?{" "}
            <Link href="/register" className="font-bold text-indigo-600 hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
