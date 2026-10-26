"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import {
  ShieldCheck,
  CreditCard,
  Lock,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  QrCode,
  Smartphone,
  Banknote,
  Check,
} from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart, totalCount } = useCart();
  const { user } = useAuth();

  const [customerName, setCustomerName] = useState(user?.name || "Rahul Sharma");
  const [customerEmail, setCustomerEmail] = useState(user?.email || "rahul@example.com");
  const [phone, setPhone] = useState("9876543210");
  const [pincode, setPincode] = useState("560103");
  const [address, setAddress] = useState("Flat 402, Green Glen Layout, Outer Ring Road");
  const [city, setCity] = useState("Bengaluru");
  const [state, setState] = useState("Karnataka");

  // Payment State
  const [paymentOption, setPaymentOption] = useState<"card" | "upi" | "stripe">("card");
  const [cardNumber, setCardNumber] = useState("4242 •••• •••• 4242");
  const [cardExpiry, setCardExpiry] = useState("12/28");
  const [cardCvv, setCardCvv] = useState("888");
  const [upiId, setUpiId] = useState("rahul@okaxis");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const totalMrp = items.reduce((sum, item) => sum + Math.round(item.price * 1.25) * item.quantity, 0);
  const totalSavings = totalMrp - subtotal;

  const handleCheckout = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!items.length) {
      setError("Your cart is empty. Please add products first.");
      return;
    }

    if (!customerName.trim() || !customerEmail.trim() || !address.trim()) {
      setError("Please fill out your name, email and delivery address.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const fullAddress = `${address}, ${city}, ${state} - ${pincode} (Ph: ${phone})`;
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.id, quantity: i.quantity })),
          customerName,
          customerEmail,
          shippingAddress: fullAddress,
          useStripeDirect: paymentOption === "stripe",
          paymentMethod: paymentOption,
          paymentDetails:
            paymentOption === "card"
              ? { cardNumber, cardExpiry, cardCvv }
              : paymentOption === "upi"
              ? { upiId }
              : {},
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Payment processing failed.");
      }

      clearCart();

      // If gateway returns external checkout URL, redirect there
      if (data.url && data.url.startsWith("http")) {
        window.location.href = data.url;
      } else {
        router.push(data.url || `/checkout/success?order_id=${data.orderId}`);
      }
    } catch (err: any) {
      setError(err.message || "Failed to complete payment.");
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-lg mx-auto text-center py-20 px-4 space-y-4">
        <h2 className="text-lg font-bold text-slate-800">Your Cart is Empty</h2>
        <Link
          href="/"
          className="inline-block px-5 py-2.5 bg-indigo-600 text-white text-xs font-bold rounded-xl shadow-md"
        >
          Return to Storefront
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-800 transition mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Storefront</span>
      </Link>

      <form onSubmit={handleCheckout} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Delivery & Omnipay Payment selector */}
        <div className="lg:col-span-7 space-y-6">
          {/* Section 1: Address */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-5">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">1. Delivery Address</h2>
                <p className="text-xs text-slate-500">Where should we deliver your order?</p>
              </div>
              <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                Step 1 of 2
              </span>
            </div>

            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-xs font-semibold rounded-xl border border-red-200">
                {error}
              </div>
            )}

            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1">Mobile Contact</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1">Pincode</label>
                  <input
                    type="text"
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Street Address</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1">City</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1">State</label>
                  <input
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Omnipay Payment Gateway */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-5">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">2. Payment Method</h2>
                <p className="text-xs text-slate-500">Processed securely via Omnipay multi-gateway</p>
              </div>
              <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-200">
                Omnipay Gateway
              </span>
            </div>

            {/* Gateway Selector Tabs */}
            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setPaymentOption("card")}
                className={`p-3 rounded-2xl border text-center transition-all ${
                  paymentOption === "card"
                    ? "border-indigo-600 bg-indigo-50/50 shadow-sm"
                    : "border-slate-200 hover:border-slate-300 bg-slate-50/50"
                }`}
              >
                <CreditCard
                  className={`w-5 h-5 mx-auto mb-1 ${
                    paymentOption === "card" ? "text-indigo-600" : "text-slate-400"
                  }`}
                />
                <span className="font-bold text-xs text-slate-900 block">Credit / Debit</span>
                <span className="text-[10px] text-slate-400">Omnipay Card</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentOption("upi")}
                className={`p-3 rounded-2xl border text-center transition-all ${
                  paymentOption === "upi"
                    ? "border-indigo-600 bg-indigo-50/50 shadow-sm"
                    : "border-slate-200 hover:border-slate-300 bg-slate-50/50"
                }`}
              >
                <Smartphone
                  className={`w-5 h-5 mx-auto mb-1 ${
                    paymentOption === "upi" ? "text-indigo-600" : "text-slate-400"
                  }`}
                />
                <span className="font-bold text-xs text-slate-900 block">UPI / QR</span>
                <span className="text-[10px] text-slate-400">GPay, PhonePe</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentOption("stripe")}
                className={`p-3 rounded-2xl border text-center transition-all ${
                  paymentOption === "stripe"
                    ? "border-indigo-600 bg-indigo-50/50 shadow-sm"
                    : "border-slate-200 hover:border-slate-300 bg-slate-50/50"
                }`}
              >
                <Lock
                  className={`w-5 h-5 mx-auto mb-1 ${
                    paymentOption === "stripe" ? "text-indigo-600" : "text-slate-400"
                  }`}
                />
                <span className="font-bold text-xs text-slate-900 block">Stripe API</span>
                <span className="text-[10px] text-slate-400">Checkout Session</span>
              </button>
            </div>

            {/* Interactive Payment Fields */}
            {paymentOption === "card" && (
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3 animate-in fade-in">
                <span className="text-xs font-bold text-slate-700 block">
                  Card Details (Omnipay Manual Capture)
                </span>
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
                    Card Number
                  </label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="4242 4242 4242 4242"
                    className="w-full px-3.5 py-2 bg-white border border-slate-300 rounded-xl text-xs font-mono focus:border-indigo-600 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
                      Expiry (MM/YY)
                    </label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="12/28"
                      className="w-full px-3.5 py-2 bg-white border border-slate-300 rounded-xl text-xs font-mono focus:border-indigo-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
                      CVV
                    </label>
                    <input
                      type="password"
                      value={cardCvv}
                      maxLength={4}
                      onChange={(e) => setCardCvv(e.target.value)}
                      placeholder="•••"
                      className="w-full px-3.5 py-2 bg-white border border-slate-300 rounded-xl text-xs font-mono focus:border-indigo-600 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentOption === "upi" && (
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3 animate-in fade-in">
                <span className="text-xs font-bold text-slate-700 block">
                  UPI ID / Virtual Payment Address
                </span>
                <div>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="username@okaxis or username@upi"
                    className="w-full px-3.5 py-2 bg-white border border-slate-300 rounded-xl text-xs focus:border-indigo-600 focus:outline-none font-semibold text-slate-800"
                  />
                </div>
                <div className="flex items-center gap-2 text-[11px] text-emerald-700 font-semibold bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                  <Check className="w-4 h-4" />
                  <span>Instant UPI Verification Active • Zero Transaction Surcharge</span>
                </div>
              </div>
            )}

            {paymentOption === "stripe" && (
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2 animate-in fade-in">
                <span className="text-xs font-bold text-slate-700 block">
                  Stripe Hosted Session
                </span>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Redirects to Stripe&apos;s PCI-compliant hosted checkout interface or captures via Omnipay adapter.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Order Summary & Place Order Trigger */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm space-y-5 sticky top-24">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Order Summary ({totalCount} items)
            </h3>

            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-3 text-xs">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 p-1 flex items-center justify-center flex-shrink-0">
                    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-slate-800 truncate">{item.title}</h4>
                    <span className="text-slate-400 text-[11px]">Qty: {item.quantity}</span>
                  </div>
                  <span className="font-extrabold text-slate-900">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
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
              <div className="pt-2 border-t border-slate-200 flex justify-between text-base font-black text-slate-900">
                <span>Total Amount</span>
                <span className="text-indigo-600">₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {/* DIRECT ONCLICK BUTTON - Guaranteed to trigger handleCheckout */}
            <button
              type="button"
              onClick={() => handleCheckout()}
              disabled={loading}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 transition active:scale-98 disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Processing Payment via Omnipay...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Pay ₹{subtotal.toLocaleString("en-IN")} Now</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Omnipay 256-bit Encrypted Transaction</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
