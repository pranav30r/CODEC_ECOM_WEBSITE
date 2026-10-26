"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Lock, Mail, User, ArrowRight, Cpu, Sparkles } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await register(name, email, password);
    if (!res.success) {
      setError(res.error || "Failed to create account");
      setLoading(false);
    } else {
      router.push("/");
      router.refresh();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[500px]">
        {/* Left Column: Brand Showcase */}
        <div className="md:col-span-5 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white p-10 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 to-emerald-400 text-white flex items-center justify-center font-bold">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <span className="font-extrabold text-xl tracking-tight">PRANAV TECH</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">Create Account</h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Join Pranav Tech to experience instant electronic item checkout, track deliveries, and manage your profile.
            </p>
            <div className="inline-flex items-center gap-2 bg-indigo-900/60 border border-indigo-700/60 px-3.5 py-1.5 rounded-full text-sm text-indigo-200 font-semibold">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              Direct access to all products
            </div>
          </div>
          <div className="text-sm text-slate-400">
            <span className="text-emerald-400 font-bold">Academic Project</span> • Omnipay Demo
          </div>
        </div>

        {/* Right Column: Register Form */}
        <div className="md:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full space-y-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">Sign Up</h3>
              <p className="text-sm text-slate-500 mt-1">Get started in seconds with your name and email</p>
            </div>

            {error && (
              <div className="p-4 bg-red-50 text-red-700 text-sm font-semibold rounded-2xl border border-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-bold text-slate-700 block mb-1.5">Full Name</label>
                <div className="relative">
                  <User className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-2xl text-base text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-bold text-slate-700 block mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-2xl text-base text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-bold text-slate-700 block mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-2xl text-base text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold rounded-2xl text-base shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2.5 transition disabled:opacity-50 cursor-pointer"
              >
                <span>{loading ? "Creating..." : "Create Account"}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            <p className="text-center text-sm text-slate-500 pt-2">
              Already have an account?{" "}
              <Link href="/login" className="font-bold text-indigo-600 hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
