"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { X, Trash2, ArrowRight, ShoppingBag, Truck } from "lucide-react";

export default function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, subtotal, totalCount } =
    useCart();

  if (!isCartOpen) return null;

  const totalMrp = items.reduce((sum, item) => sum + Math.round(item.price * 1.25) * item.quantity, 0);
  const totalSavings = totalMrp - subtotal;
  const freeShippingGoal = 5000;
  const progress = Math.min(100, Math.round((subtotal / freeShippingGoal) * 100));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute inset-0 bg-black/45 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="px-6 py-5 border-b border-neutral-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-6 h-6 text-[#111111]" />
              <h2 className="text-lg sm:text-xl font-bold text-[#111111]">
                Your Bag ({totalCount})
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-xl text-neutral-500 hover:text-[#111111] hover:bg-[#f5f5f7] transition cursor-pointer"
              aria-label="Close bag"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Priority Shipping Progress */}
          {items.length > 0 && (
            <div className="px-6 py-3.5 bg-[#f5f5f7] border-b border-neutral-200 space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium text-[#111111]">
                <Truck className="w-5 h-5 flex-shrink-0" />
                {subtotal >= freeShippingGoal ? (
                  <span>You unlocked Free Priority Express Shipping</span>
                ) : (
                  <span>
                    Add ₹{(freeShippingGoal - subtotal).toLocaleString("en-IN")} more for Priority Express Shipping
                  </span>
                )}
              </div>
              <div className="w-full h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#111111] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-20 space-y-4">
                <div className="w-16 h-16 mx-auto bg-[#f5f5f7] text-neutral-400 rounded-2xl flex items-center justify-center">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-[#111111]">Your bag is empty</h3>
                <p className="text-base text-neutral-500 max-w-xs mx-auto">
                  Explore our electronics catalog to add items to your bag.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="h-12 px-6 bg-[#111111] text-white text-base font-semibold rounded-xl cursor-pointer"
                >
                  Browse Store
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-neutral-200 p-4 space-y-3"
                >
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-xl bg-[#f5f5f7] p-2 flex items-center justify-center flex-shrink-0">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-base font-semibold text-[#111111] line-clamp-1">
                        {item.title}
                      </h4>
                      <p className="text-sm text-neutral-500 mt-0.5">Official Brand Warranty</p>

                      <div className="flex items-baseline gap-2 mt-1.5">
                        <span className="text-base sm:text-lg font-bold text-[#111111]">
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </span>
                        <span className="text-sm text-neutral-400 line-through">
                          ₹{(Math.round(item.price * 1.25) * item.quantity).toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-neutral-100 pt-3">
                    <div className="flex items-center border border-neutral-300 rounded-xl overflow-hidden bg-white">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="h-10 px-3.5 hover:bg-[#f5f5f7] text-[#111111] font-bold transition cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-3.5 text-sm font-bold text-[#111111]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        disabled={item.quantity >= item.stock}
                        className="h-10 px-3.5 hover:bg-[#f5f5f7] text-[#111111] font-bold disabled:opacity-30 transition cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-sm font-medium text-neutral-500 hover:text-red-600 transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-[18px] h-[18px]" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Summary Footer */}
          {items.length > 0 && (
            <div className="bg-[#f5f5f7] border-t border-neutral-200 p-6 space-y-4">
              <div className="space-y-2 text-sm sm:text-base text-neutral-600">
                <div className="flex justify-between">
                  <span>Subtotal ({totalCount} items)</span>
                  <span className="font-semibold text-[#111111]">₹{totalMrp.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Store Savings</span>
                  <span>- ₹{totalSavings.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-[#111111] font-semibold">Free</span>
                </div>
                <div className="pt-3 border-t border-neutral-200 flex justify-between text-lg sm:text-xl font-bold text-[#111111]">
                  <span>Total</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="w-full h-13 py-3.5 bg-[#111111] hover:bg-neutral-800 text-white font-semibold text-base rounded-xl flex items-center justify-center gap-2.5 transition"
              >
                <span>Checkout</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
