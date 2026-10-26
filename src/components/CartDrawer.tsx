"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck } from "lucide-react";

export default function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, subtotal, totalCount } =
    useCart();

  if (!isCartOpen) return null;

  const totalMrp = items.reduce((sum, item) => sum + Math.round(item.price * 1.25) * item.quantity, 0);
  const totalSavings = totalMrp - subtotal;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header - Height 72px */}
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Shopping Cart ({totalCount})
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-20 space-y-4">
                <div className="w-20 h-20 mx-auto mb-4 bg-slate-50 text-slate-300 rounded-3xl flex items-center justify-center">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-800">Your cart is empty</h3>
                <p className="text-sm sm:text-base text-slate-500 max-w-xs mx-auto">
                  Explore our curated electronics collection to get started.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="h-12 px-6 bg-indigo-600 text-white text-sm sm:text-base font-bold rounded-2xl shadow-lg shadow-indigo-600/25 cursor-pointer"
                >
                  Browse Store
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm space-y-3"
                >
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-2xl bg-slate-50 border border-slate-100 p-2 flex items-center justify-center flex-shrink-0">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm sm:text-base font-semibold text-slate-900 line-clamp-1">
                        {item.title}
                      </h4>
                      <p className="text-sm text-slate-400 mt-0.5">Brand Warranty Included</p>

                      <div className="flex items-baseline gap-2 mt-1.5">
                        <span className="text-base sm:text-lg font-bold text-slate-900">
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </span>
                        <span className="text-sm text-slate-400 line-through">
                          ₹{(Math.round(item.price * 1.25) * item.quantity).toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                    {/* Quantity controls */}
                    <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="h-10 px-3.5 hover:bg-slate-200 text-slate-700 font-bold transition cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-3.5 text-sm font-bold text-slate-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        disabled={item.quantity >= item.stock}
                        className="h-10 px-3.5 hover:bg-slate-200 text-slate-700 font-bold disabled:opacity-30 transition cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-sm font-bold text-slate-400 hover:text-red-500 transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-[18px] h-[18px]" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Price Breakdown Footer */}
          {items.length > 0 && (
            <div className="bg-slate-50 border-t border-slate-200/90 p-6 space-y-4">
              <div className="space-y-2 text-sm sm:text-base text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal ({totalCount} items)</span>
                  <span className="font-semibold text-slate-900">₹{totalMrp.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Store Discount</span>
                  <span>- ₹{totalSavings.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between">
                  <span>Express Shipping</span>
                  <span className="text-emerald-600 font-bold">Free</span>
                </div>
                <div className="pt-3 border-t border-slate-200 flex justify-between text-lg sm:text-xl font-black text-slate-900">
                  <span>Total Payable</span>
                  <span className="text-indigo-600">₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
              </div>

              {/* Checkout CTA - 52px tall */}
              <Link
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="w-full h-13 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm sm:text-base rounded-2xl flex items-center justify-center gap-2.5 shadow-xl shadow-indigo-600/30 transition-all active:scale-98"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
