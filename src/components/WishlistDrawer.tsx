"use client";

import React from "react";
import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { X, Heart, ShoppingCart, Trash2 } from "lucide-react";

export default function WishlistDrawer() {
  const { items, isWishlistOpen, setIsWishlistOpen, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (!isWishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
        onClick={() => setIsWishlistOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="h-[72px] bg-[#0f172a] text-white px-6 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-3">
              <Heart className="w-6 h-6 text-rose-400 fill-rose-400" />
              <h2 className="font-bold text-lg sm:text-xl tracking-tight">
                Saved Wishlist ({items.length})
              </h2>
            </div>
            <button
              onClick={() => setIsWishlistOpen(false)}
              className="p-2 hover:bg-slate-800 rounded-xl transition cursor-pointer"
              aria-label="Close wishlist"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-20 space-y-4">
                <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mx-auto">
                  <Heart className="w-8 h-8" />
                </div>
                <p className="text-lg font-bold text-slate-800">No saved items yet</p>
                <p className="text-sm text-slate-500 max-w-xs mx-auto">
                  Tap the heart icon on any product to save it here for later.
                </p>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200 p-4 flex gap-4 items-center shadow-xs"
                >
                  <Link
                    href={`/products/${item.id}`}
                    onClick={() => setIsWishlistOpen(false)}
                    className="w-20 h-20 rounded-xl bg-slate-50 border border-slate-100 p-2 flex-shrink-0 flex items-center justify-center"
                  >
                    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-contain" />
                  </Link>

                  <div className="flex-1 min-w-0 space-y-1.5">
                    <Link
                      href={`/products/${item.id}`}
                      onClick={() => setIsWishlistOpen(false)}
                      className="font-semibold text-slate-900 text-base line-clamp-1 hover:text-indigo-600"
                    >
                      {item.title}
                    </Link>
                    <p className="text-lg font-black text-slate-900">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => {
                          addToCart(item, 1);
                          removeFromWishlist(item.id);
                          setIsWishlistOpen(false);
                        }}
                        disabled={item.stock <= 0}
                        className="h-10 px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl flex items-center gap-2 transition cursor-pointer disabled:opacity-40"
                      >
                        <ShoppingCart className="w-[18px] h-[18px]" />
                        <span>Move to Cart</span>
                      </button>
                      <button
                        onClick={() => removeFromWishlist(item.id)}
                        className="h-10 px-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition cursor-pointer"
                        title="Remove from wishlist"
                      >
                        <Trash2 className="w-[18px] h-[18px]" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
