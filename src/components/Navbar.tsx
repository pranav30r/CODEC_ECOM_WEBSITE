"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { usePathname, useRouter } from "next/navigation";
import {
  ShoppingBag,
  Search,
  LogOut,
  Package,
  Shield,
  ChevronDown,
  Menu,
  X,
  Heart,
  User,
  ArrowRight,
} from "lucide-react";

const NAV_CATEGORIES = [
  { label: "Mobiles", slug: "mobiles" },
  { label: "Laptops", slug: "electronics" },
  { label: "Audio", slug: "audio" },
  { label: "Wearables", slug: "wearables" },
  { label: "Accessories", slug: "appliances" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalCount, setIsCartOpen } = useCart();
  const { items: wishlistItems, setIsWishlistOpen } = useWishlist();
  const pathname = usePathname();
  const router = useRouter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setSearchOpen(true);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    setSearching(true);
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/products?search=${encodeURIComponent(searchQuery)}&limit=6`);
        const data = await res.json();
        if (Array.isArray(data)) setSearchResults(data);
      } catch (e) {
        console.error(e);
      } finally {
        setSearching(false);
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleCategoryClick = (slug: string) => {
    setMobileMenuOpen(false);
    router.push(`/?category=${slug}#catalog`);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200">
      {/* Top Announcement Bar */}
      <div className="bg-[#09090b] text-neutral-300 text-sm py-2 px-6 lg:px-12">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
          <span>Free express delivery across India · Official brand warranty</span>
          <span className="hidden sm:inline text-neutral-400">
            10% off with code <strong className="text-white font-semibold">PRANAV10</strong>
          </span>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-6">
        {/* Wordmark + Inline Category Links */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-baseline gap-2 flex-shrink-0">
            <span className="text-2xl font-extrabold tracking-tight text-[#09090b]">
              PRANAV
            </span>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Tech
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-1">
            {NAV_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => handleCategoryClick(cat.slug)}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-neutral-600 hover:text-[#09090b] hover:bg-[#f5f5f7] transition cursor-pointer"
              >
                {cat.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Live Search */}
        <div ref={searchRef} className="flex-1 max-w-md relative hidden md:block">
          <div className="relative flex items-center bg-[#f5f5f7] border border-transparent focus-within:border-neutral-400 focus-within:bg-white rounded-xl h-12 transition-colors">
            <Search className="w-5 h-5 text-neutral-500 ml-4 flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onFocus={() => setSearchOpen(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchOpen(true);
              }}
              placeholder="Search hardware, brands..."
              className="w-full px-3.5 py-2 text-base text-[#09090b] placeholder-neutral-500 bg-transparent focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSearchResults([]);
                }}
                className="text-neutral-500 hover:text-[#09090b] mr-3.5 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {searchOpen && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-14 bg-white text-[#09090b] rounded-xl shadow-2xl border border-neutral-200 overflow-hidden z-50">
              {searching ? (
                <div className="p-5 text-sm text-neutral-500">Searching...</div>
              ) : searchResults.length === 0 ? (
                <div className="p-5 text-sm text-neutral-500">
                  No products found for &ldquo;{searchQuery}&rdquo;
                </div>
              ) : (
                <div className="divide-y divide-neutral-100 max-h-96 overflow-y-auto">
                  {searchResults.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery("");
                        router.push(`/products/${item.id}`);
                      }}
                      className="w-full px-5 py-3.5 flex items-center gap-4 hover:bg-[#f5f5f7] transition text-left cursor-pointer"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-12 h-12 rounded-lg object-contain bg-[#f5f5f7] p-1 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-[#09090b] text-base truncate">
                          {item.title}
                        </p>
                        <p className="text-sm text-neutral-500">
                          {item.brand} · {item.category?.name}
                        </p>
                      </div>
                      <span className="font-bold text-[#09090b] text-base flex-shrink-0">
                        ₹{item.price.toLocaleString("en-IN")}
                      </span>
                      <ArrowRight className="w-5 h-5 text-neutral-400" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Utility Actions */}
        <div className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base font-medium">
          <Link
            href="/admin"
            className={`hidden lg:flex items-center gap-2 h-11 px-4 rounded-xl transition ${
              pathname === "/admin"
                ? "bg-[#f5f5f7] text-[#09090b] font-semibold"
                : "text-neutral-600 hover:text-[#09090b] hover:bg-[#f5f5f7]"
            }`}
          >
            <Shield className="w-5 h-5" />
            <span>Admin</span>
          </Link>

          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdown(!userDropdown)}
                className="flex items-center gap-2 h-11 px-3.5 rounded-xl hover:bg-[#f5f5f7] text-[#09090b] transition cursor-pointer"
              >
                <User className="w-5 h-5 text-neutral-700" />
                <span className="text-sm sm:text-base font-semibold max-w-[110px] truncate hidden sm:inline">
                  {user.name}
                </span>
                <ChevronDown className="w-5 h-5 text-neutral-500" />
              </button>

              {userDropdown && (
                <div
                  onMouseLeave={() => setUserDropdown(false)}
                  className="absolute right-0 top-13 w-64 bg-white rounded-xl shadow-xl text-[#09090b] py-2 text-sm border border-neutral-200 z-50"
                >
                  <div className="px-5 py-3 border-b border-neutral-100">
                    <p className="font-bold text-base">{user.name}</p>
                    <p className="text-sm text-neutral-500 truncate">{user.email}</p>
                  </div>
                  <Link
                    href="/orders"
                    onClick={() => setUserDropdown(false)}
                    className="flex items-center gap-2.5 px-5 py-3 hover:bg-[#f5f5f7] text-neutral-700"
                  >
                    <Package className="w-5 h-5" />
                    <span>My Orders</span>
                  </Link>
                  {user.role === "ADMIN" && (
                    <Link
                      href="/admin"
                      onClick={() => setUserDropdown(false)}
                      className="flex items-center gap-2.5 px-5 py-3 hover:bg-[#f5f5f7] text-neutral-700 font-semibold"
                    >
                      <Shield className="w-5 h-5" />
                      <span>Store Admin</span>
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      logout();
                      setUserDropdown(false);
                    }}
                    className="w-full text-left flex items-center gap-2.5 px-5 py-3 hover:bg-red-50 text-red-600 font-semibold border-t border-neutral-100 mt-1 cursor-pointer"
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
              className="h-11 px-4 rounded-xl hover:bg-[#f5f5f7] text-[#09090b] font-semibold transition flex items-center gap-2"
            >
              <User className="w-5 h-5" />
              <span className="hidden sm:inline">Sign In</span>
            </Link>
          )}

          {/* Wishlist */}
          <button
            onClick={() => setIsWishlistOpen(true)}
            className="relative flex items-center justify-center w-11 h-11 rounded-xl hover:bg-[#f5f5f7] text-[#09090b] transition cursor-pointer"
            aria-label="Open wishlist"
            title="Saved items"
          >
            <Heart className="w-6 h-6" />
            {wishlistItems.length > 0 && (
              <span className="absolute top-1 right-1 bg-[#09090b] text-white font-bold text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {wishlistItems.length}
              </span>
            )}
          </button>

          {/* Bag */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2.5 h-11 px-5 bg-[#09090b] hover:bg-neutral-800 text-white rounded-xl font-semibold text-sm sm:text-base transition cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="hidden sm:inline">Bag</span>
            {totalCount > 0 && (
              <span className="bg-white text-[#09090b] font-bold text-xs px-2 py-0.5 rounded-full">
                {totalCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2.5 text-neutral-700 hover:bg-[#f5f5f7] rounded-xl"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-neutral-200 px-6 py-4 space-y-3 text-base text-[#09090b]">
          <div className="relative flex items-center bg-[#f5f5f7] rounded-xl h-12 px-3 md:hidden">
            <Search className="w-5 h-5 text-neutral-500 mr-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && searchResults[0]) {
                  setMobileMenuOpen(false);
                  router.push(`/products/${searchResults[0].id}`);
                }
              }}
              placeholder="Search products..."
              className="w-full bg-transparent text-[#09090b] placeholder-neutral-500 focus:outline-none text-base"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {NAV_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => handleCategoryClick(cat.slug)}
                className="px-4 py-2 rounded-xl bg-[#f5f5f7] text-sm font-semibold"
              >
                {cat.label}
              </button>
            ))}
          </div>
          <Link href="/orders" onClick={() => setMobileMenuOpen(false)} className="block py-2 font-semibold">
            My Orders
          </Link>
          <Link href="/admin" onClick={() => setMobileMenuOpen(false)} className="block py-2 font-semibold">
            Store Admin
          </Link>
        </div>
      )}
    </header>
  );
}
