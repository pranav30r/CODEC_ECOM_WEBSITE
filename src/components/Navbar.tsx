"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import {
  Search,
  ShoppingBag,
  User,
  Package,
  Shield,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Cpu,
} from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 glass-header border-b border-slate-800 text-white shadow-xl">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-6 sm:gap-10">
        {/* Brand Logo & Title */}
        <Link href="/" className="flex items-center gap-3.5 group flex-shrink-0">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-emerald-400 p-0.5 shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Cpu className="w-6 h-6 text-indigo-400 group-hover:text-emerald-400 transition-colors" />
            </div>
          </div>
          <div className="leading-tight">
            <span className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-1.5">
              PRANAV <span className="text-emerald-400 font-extrabold">TECH</span>
            </span>
            <span className="text-sm text-slate-400 font-semibold tracking-wider uppercase block">
              Electronics & Audio Store
            </span>
          </div>
        </Link>

        {/* Search Bar - 48-52px Tall */}
        <div className="flex-1 max-w-2xl relative hidden md:block">
          <div className="relative flex items-center bg-slate-900/90 border border-slate-700/80 rounded-2xl shadow-inner overflow-hidden h-12 focus-within:border-indigo-500 transition-colors">
            <Search className="w-5 h-5 text-slate-400 ml-4 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search flagship audio, smartphones, laptops, smartwatches..."
              onClick={() => {
                if (pathname !== "/") window.location.href = "/";
              }}
              className="w-full px-3.5 py-2 text-sm sm:text-base text-slate-200 placeholder-slate-400 bg-transparent focus:outline-none"
            />
            <span className="text-xs bg-slate-800 text-slate-400 font-mono px-2.5 py-1 rounded-lg mr-3 border border-slate-700">
              Ctrl+K
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4 text-sm sm:text-base font-semibold">
          {/* Admin shortcut */}
          <Link
            href="/admin"
            className={`hidden lg:flex items-center gap-2 h-12 px-5 rounded-2xl border transition-all ${
              pathname === "/admin"
                ? "bg-indigo-600/25 text-indigo-300 border-indigo-500/50"
                : "text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white hover:bg-slate-900"
            }`}
          >
            <Shield className="w-5 h-5 text-indigo-400" />
            <span>Store Admin</span>
          </Link>

          {/* User Button */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdown(!userDropdown)}
                className="flex items-center gap-2.5 h-12 px-4 rounded-2xl bg-slate-900 border border-slate-700/80 hover:border-slate-600 transition"
              >
                <div className="w-7 h-7 rounded-xl bg-indigo-600 flex items-center justify-center text-xs font-bold text-white">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-bold max-w-[120px] truncate text-slate-200">{user.name}</span>
                <ChevronDown className="w-5 h-5 text-slate-400" />
              </button>

              {userDropdown && (
                <div
                  onMouseLeave={() => setUserDropdown(false)}
                  className="absolute right-0 top-14 w-64 bg-slate-900 rounded-2xl shadow-2xl text-slate-200 py-2 text-sm border border-slate-800 z-50 animate-in fade-in zoom-in-95"
                >
                  <div className="px-5 py-3 border-b border-slate-800">
                    <p className="font-bold text-white text-base">{user.name}</p>
                    <p className="text-sm text-slate-400 truncate mt-0.5">{user.email}</p>
                  </div>
                  <Link
                    href="/orders"
                    onClick={() => setUserDropdown(false)}
                    className="flex items-center gap-2.5 px-5 py-3 hover:bg-slate-800 text-slate-300 hover:text-white"
                  >
                    <Package className="w-5 h-5 text-emerald-400" />
                    <span>My Orders</span>
                  </Link>
                  {user.role === "ADMIN" && (
                    <Link
                      href="/admin"
                      onClick={() => setUserDropdown(false)}
                      className="flex items-center gap-2.5 px-5 py-3 hover:bg-slate-800 text-indigo-300 font-semibold"
                    >
                      <Shield className="w-5 h-5 text-indigo-400" />
                      <span>Admin Hub</span>
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      logout();
                      setUserDropdown(false);
                    }}
                    className="w-full text-left flex items-center gap-2.5 px-5 py-3 hover:bg-red-500/10 text-red-400 border-t border-slate-800"
                  >
                    <LogOut className="w-5 h-5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="h-12 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 rounded-2xl text-sm sm:text-base font-bold transition shadow-lg shadow-indigo-600/25 active:scale-95"
            >
              <User className="w-5 h-5" />
              <span>Sign In</span>
            </Link>
          )}

          {/* Cart Pill - min 48px height */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2.5 h-12 px-5 rounded-2xl bg-slate-900 border border-slate-700/80 hover:border-slate-600 text-slate-200 hover:text-white transition relative active:scale-95"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5 text-emerald-400" />
              {totalCount > 0 && (
                <span className="absolute -top-2.5 -right-2.5 bg-emerald-500 text-slate-950 font-black text-xs w-5 h-5 rounded-full flex items-center justify-center shadow-md">
                  {totalCount}
                </span>
              )}
            </div>
            <span className="font-bold">Cart</span>
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-3 rounded-2xl text-slate-400 hover:text-white hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 text-slate-200 border-t border-slate-800 px-6 py-4 space-y-3 text-sm">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 font-semibold text-emerald-400 text-base"
          >
            Storefront
          </Link>
          <Link
            href="/orders"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-slate-300 font-medium text-base"
          >
            My Orders
          </Link>
          <Link
            href="/admin"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-indigo-300 font-bold text-base"
          >
            Store Admin Dashboard
          </Link>
        </div>
      )}
    </header>
  );
}
