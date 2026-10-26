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
    <header className="sticky top-0 z-50 glass-header border-b border-slate-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-emerald-400 p-0.5 shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Cpu className="w-5 h-5 text-indigo-400 group-hover:text-emerald-400 transition-colors" />
            </div>
          </div>
          <div className="leading-none">
            <span className="text-lg font-black tracking-tight text-white flex items-center gap-1">
              PRANAV <span className="text-emerald-400 font-extrabold">TECH</span>
            </span>
            <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">
              Electronics & Gadgets
            </span>
          </div>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-xl relative">
          <div className="relative flex items-center bg-slate-900/90 border border-slate-700/80 rounded-xl shadow-inner overflow-hidden h-10 focus-within:border-indigo-500 transition-colors">
            <Search className="w-4 h-4 text-slate-400 ml-3.5 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search audio, smartphones, laptops, smartwatches..."
              onClick={() => {
                if (pathname !== "/") window.location.href = "/";
              }}
              className="w-full px-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 bg-transparent focus:outline-none"
            />
            <span className="hidden sm:inline-block text-[10px] bg-slate-800 text-slate-400 font-mono px-2 py-0.5 rounded mr-2 border border-slate-700">
              Ctrl+K
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 sm:gap-4 text-xs font-semibold">
          {/* Admin shortcut */}
          <Link
            href="/admin"
            className={`hidden md:flex items-center gap-1.5 px-3 py-2 rounded-xl border transition-all ${
              pathname === "/admin"
                ? "bg-indigo-600/20 text-indigo-300 border-indigo-500/40"
                : "text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white hover:bg-slate-900"
            }`}
          >
            <Shield className="w-3.5 h-3.5 text-indigo-400" />
            <span>Store Admin</span>
          </Link>

          {/* User Button */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdown(!userDropdown)}
                className="flex items-center gap-2 py-1.5 px-3 rounded-xl bg-slate-900 border border-slate-700/80 hover:border-slate-600 transition"
              >
                <div className="w-5 h-5 rounded-full bg-indigo-600 flex items-center justify-center text-[10px] font-bold text-white">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-xs font-bold max-w-[90px] truncate text-slate-200">{user.name}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {userDropdown && (
                <div
                  onMouseLeave={() => setUserDropdown(false)}
                  className="absolute right-0 top-12 w-52 bg-slate-900 rounded-xl shadow-2xl text-slate-200 py-1.5 text-xs border border-slate-800 z-50 animate-in fade-in zoom-in-95"
                >
                  <div className="px-4 py-2.5 border-b border-slate-800">
                    <p className="font-bold text-white">{user.name}</p>
                    <p className="text-[10px] text-slate-400">{user.email}</p>
                  </div>
                  <Link
                    href="/orders"
                    onClick={() => setUserDropdown(false)}
                    className="flex items-center gap-2 px-4 py-2.5 hover:bg-slate-800 text-slate-300 hover:text-white"
                  >
                    <Package className="w-3.5 h-3.5 text-emerald-400" />
                    <span>My Orders</span>
                  </Link>
                  {user.role === "ADMIN" && (
                    <Link
                      href="/admin"
                      onClick={() => setUserDropdown(false)}
                      className="flex items-center gap-2 px-4 py-2.5 hover:bg-slate-800 text-indigo-300 font-semibold"
                    >
                      <Shield className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Admin Dashboard</span>
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      logout();
                      setUserDropdown(false);
                    }}
                    className="w-full text-left flex items-center gap-2 px-4 py-2.5 hover:bg-red-500/10 text-red-400 border-t border-slate-800"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition shadow-md shadow-indigo-600/20"
            >
              Sign In
            </Link>
          )}

          {/* Cart Pill */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700/80 hover:border-slate-600 text-slate-200 hover:text-white transition relative"
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4 text-emerald-400" />
              {totalCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-emerald-500 text-slate-950 font-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                  {totalCount}
                </span>
              )}
            </div>
            <span className="hidden sm:inline font-bold">Cart</span>
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 text-slate-200 border-t border-slate-800 px-4 py-3 space-y-2 text-xs">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 font-semibold text-emerald-400"
          >
            Storefront
          </Link>
          <Link
            href="/orders"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-slate-300 font-medium"
          >
            My Orders
          </Link>
          <Link
            href="/admin"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-indigo-300 font-bold"
          >
            Store Admin Dashboard
          </Link>
        </div>
      )}
    </header>
  );
}
