"use client";

import React from "react";
import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { X, Heart, ShoppingBag, Trash2 } from "lucide-react";

export default function WishlistDrawer() {
  const { items, isWishlistOpen, setIsWishlistOpen, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (!isWishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute inset-0 bg-black/45 backdrop-blur-xs transition-opacity"
        onClick={() => setIsWishlistOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          <div className="px-6 py-5 border-b border-neutral-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart className="w-6 h-6 text-[#111111]" />
              <h2 className="font-bold text-lg sm:text-xl text-[#111111]">
                Saved Items ({items.length})
              </h2>
            </div>
            <button
              onClick={() => setIsWishlistOpen(false)}
              className="p-2 hover:bg-[#f5f5f7] rounded-xl text-neutral-500 hover:text-[#111111] transition cursor-pointer"
              aria-label="Close saved items"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-20 space-y-4">
                <div className="w-16 h-16 bg-[#f5f5f7] text-neutral-400 rounded-2xl flex items-center justify-center mx-auto">
                  <Heart className="w-8 h-8" />
                </div>
                <p className="text-lg font-bold text-[#111111]">No saved items</p>
                <p className="text-base text-neutral-500 max-w-xs mx-auto">
                  Tap the heart icon on any product to save it for later.
                </p>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-neutral-200 p-4 flex gap-4 items-center"
                >
                  <Link
                    href={`/products/${item.id}`}
                    onClick={() => setIsWishlistOpen(false)}
                    className="w-20 h-20 rounded-xl bg-[#f5f5f7] p-2 flex-shrink-0 flex items-center justify-center"
                  >
                    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-contain" />
                  </Link>

                  <div className="flex-1 min-w-0 space-y-1.5">
                    <Link
                      href={`/products/${item.id}`}
                      onClick={() => setIsWishlistOpen(false)}
                      className="font-semibold text-[#111111] text-base line-clamp-1 hover:underline"
                    >
                      {item.title}
                    </Link>
                    <p className="text-lg font-bold text-[#111111]">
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
                        className="h-10 px-4 bg-[#111111] hover:bg-neutral-800 text-white text-sm font-semibold rounded-xl flex items-center gap-2 transition cursor-pointer disabled:opacity-40"
                      >
                        <ShoppingBag className="w-[18px] h-[18px]" />
                        <span>Move to Bag</span>
                      </button>
                      <button
                        onClick={() => removeFromWishlist(item.id)}
                        className="h-10 px-3 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition cursor-pointer"
                        title="Remove"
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
