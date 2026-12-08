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
  Smartphone,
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

  // Promo / Coupon state
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    label: string;
    discountAmount: number;
  } | null>(null);
  const [couponError, setCouponError] = useState("");
  const [checkingCoupon, setCheckingCoupon] = useState(false);

  const totalMrp = items.reduce((sum, item) => sum + Math.round(item.price * 1.25) * item.quantity, 0);
  const totalSavings = totalMrp - subtotal;
  const finalPayable = Math.max(0, subtotal - (appliedCoupon?.discountAmount || 0));

  const handleApplyCoupon = async () => {
    if (!couponInput.trim()) return;
    setCheckingCoupon(true);
    setCouponError("");
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponInput, subtotal }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAppliedCoupon(null);
        setCouponError(data.error || "Invalid promo code");
      } else {
        setAppliedCoupon({
          code: data.code,
          label: data.label,
          discountAmount: data.discountAmount,
        });
      }
    } catch {
      setCouponError("Unable to validate coupon right now.");
    } finally {
      setCheckingCoupon(false);
    }
  };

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
          couponCode: appliedCoupon?.code || undefined,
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
      <div className="max-w-lg mx-auto text-center py-24 px-6 space-y-5">
        <h2 className="text-2xl font-bold text-slate-800">Your Cart is Empty</h2>
        <p className="text-base text-slate-500">Add products to your cart before proceeding to checkout.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 h-12 px-6 bg-indigo-600 text-white text-base font-bold rounded-2xl shadow-md"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Return to Storefront</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-2.5 text-base font-semibold text-slate-500 hover:text-slate-800 transition mb-8"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Storefront</span>
      </Link>

      <form onSubmit={handleCheckout} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Delivery & Omnipay Payment selector */}
        <div className="lg:col-span-7 space-y-8">
          {/* Section 1: Address */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-8 sm:p-10 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">1. Delivery Address</h2>
                <p className="text-sm text-slate-500 mt-0.5">Where should we deliver your order?</p>
              </div>
              <span className="text-sm font-bold text-emerald-700 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200">
                Step 1 of 2
              </span>
            </div>

            {error && (
              <div className="p-4 bg-red-50 text-red-700 text-sm font-semibold rounded-2xl border border-red-200">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm sm:text-base focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-1.5">Mobile Contact</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm sm:text-base focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-1.5">Pincode</label>
                  <input
                    type="text"
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm sm:text-base focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm sm:text-base focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-bold text-slate-700 block mb-1.5">Street Address</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm sm:text-base focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-1.5">City</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm sm:text-base focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-1.5">State</label>
                  <input
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm sm:text-base focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Omnipay Payment Gateway */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-8 sm:p-10 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">2. Payment Method</h2>
                <p className="text-sm text-slate-500">Processed securely via Omnipay multi-gateway</p>
              </div>
              <span className="text-sm font-bold text-indigo-700 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-200">
                Omnipay Gateway
              </span>
            </div>

            {/* Gateway Selector Tabs - Min 56px height */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => setPaymentOption("card")}
                className={`p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                  paymentOption === "card"
                    ? "border-indigo-600 bg-indigo-50/50 shadow-md"
                    : "border-slate-200 hover:border-slate-300 bg-slate-50/50"
                }`}
              >
                <CreditCard
                  className={`w-6 h-6 mx-auto mb-1.5 ${
                    paymentOption === "card" ? "text-indigo-600" : "text-slate-400"
                  }`}
                />
                <span className="font-bold text-sm sm:text-base text-slate-900 block">Credit / Debit</span>
                <span className="text-sm text-slate-500">Omnipay Card</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentOption("upi")}
                className={`p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                  paymentOption === "upi"
                    ? "border-indigo-600 bg-indigo-50/50 shadow-md"
                    : "border-slate-200 hover:border-slate-300 bg-slate-50/50"
                }`}
              >
                <Smartphone
                  className={`w-6 h-6 mx-auto mb-1.5 ${
                    paymentOption === "upi" ? "text-indigo-600" : "text-slate-400"
                  }`}
                />
                <span className="font-bold text-sm sm:text-base text-slate-900 block">UPI / QR</span>
                <span className="text-sm text-slate-500">GPay, PhonePe</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentOption("stripe")}
                className={`p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                  paymentOption === "stripe"
                    ? "border-indigo-600 bg-indigo-50/50 shadow-md"
                    : "border-slate-200 hover:border-slate-300 bg-slate-50/50"
                }`}
              >
                <Lock
                  className={`w-6 h-6 mx-auto mb-1.5 ${
                    paymentOption === "stripe" ? "text-indigo-600" : "text-slate-400"
                  }`}
                />
                <span className="font-bold text-sm sm:text-base text-slate-900 block">Stripe API</span>
                <span className="text-sm text-slate-500">Checkout Session</span>
              </button>
            </div>

            {/* Interactive Payment Fields */}
            {paymentOption === "card" && (
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-4 animate-in fade-in">
                <span className="text-sm font-bold text-slate-800 block">
                  Card Details (Omnipay Manual Capture)
                </span>
                <div>
                  <label className="text-sm font-bold text-slate-600 uppercase block mb-1.5">
                    Card Number
                  </label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="4242 4242 4242 4242"
                    className="w-full h-12 px-4 bg-white border border-slate-300 rounded-2xl text-sm sm:text-base font-mono focus:border-indigo-600 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-bold text-slate-600 uppercase block mb-1.5">
                      Expiry (MM/YY)
                    </label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="12/28"
                      className="w-full h-12 px-4 bg-white border border-slate-300 rounded-2xl text-sm sm:text-base font-mono focus:border-indigo-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-slate-600 uppercase block mb-1.5">
                      CVV Code
                    </label>
                    <input
                      type="password"
                      value={cardCvv}
                      maxLength={4}
                      onChange={(e) => setCardCvv(e.target.value)}
                      placeholder="•••"
                      className="w-full h-12 px-4 bg-white border border-slate-300 rounded-2xl text-sm sm:text-base font-mono focus:border-indigo-600 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentOption === "upi" && (
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-4 animate-in fade-in">
                <span className="text-sm font-bold text-slate-800 block">
                  UPI ID / Virtual Payment Address
                </span>
                <div>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="username@okaxis or username@upi"
                    className="w-full h-12 px-4 bg-white border border-slate-300 rounded-2xl text-sm sm:text-base focus:border-indigo-600 focus:outline-none font-semibold text-slate-800"
                  />
                </div>
                <div className="flex items-center gap-2.5 text-sm text-emerald-800 font-semibold bg-emerald-50 p-3.5 rounded-2xl border border-emerald-200">
                  <Check className="w-5 h-5 text-emerald-600" />
                  <span>Instant UPI Verification Active • Zero Transaction Surcharge</span>
                </div>
              </div>
            )}

            {paymentOption === "stripe" && (
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 animate-in fade-in">
                <span className="text-sm font-bold text-slate-800 block">
                  Stripe Hosted Session
                </span>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Redirects to Stripe&apos;s PCI-compliant hosted checkout interface or captures via Omnipay adapter.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Order Summary & Place Order Trigger */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-white rounded-3xl border border-slate-200/90 p-8 shadow-sm space-y-6 sticky top-28">
            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">
              Order Summary ({totalCount} items)
            </h3>

            <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-3.5 text-sm">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 p-1.5 flex items-center justify-center flex-shrink-0">
                    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-slate-800 truncate text-sm sm:text-base">{item.title}</h4>
                    <span className="text-slate-400 text-sm">Qty: {item.quantity}</span>
                  </div>
                  <span className="font-extrabold text-slate-900 text-base">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>

            {/* Promo Code Box */}
            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              <label className="text-sm font-bold text-slate-700 block">
                Promo Code (Try: PRANAV10, TECH1500)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="Enter promo code"
                  className="flex-1 h-12 px-4 rounded-2xl border border-slate-200 bg-slate-50 text-base font-mono uppercase focus:bg-white focus:border-indigo-600 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  disabled={checkingCoupon || !couponInput.trim()}
                  className="h-12 px-5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl text-sm transition cursor-pointer disabled:opacity-40"
                >
                  {checkingCoupon ? "..." : "Apply"}
                </button>
              </div>
              {couponError && <p className="text-sm font-semibold text-red-600">{couponError}</p>}
              {appliedCoupon && (
                <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-2.5 rounded-xl text-sm font-semibold">
                  <span>
                    {appliedCoupon.code} applied (-₹{appliedCoupon.discountAmount.toLocaleString("en-IN")})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setAppliedCoupon(null);
                      setCouponInput("");
                    }}
                    className="text-emerald-700 underline font-bold cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-2.5 text-sm sm:text-base text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">₹{totalMrp.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-emerald-600 font-medium">
                <span>Store Discount</span>
                <span>- ₹{totalSavings.toLocaleString("en-IN")}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Promo ({appliedCoupon.code})</span>
                  <span>- ₹{appliedCoupon.discountAmount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Express Shipping</span>
                <span className="text-emerald-600 font-bold">Free</span>
              </div>
              <div className="pt-3 border-t border-slate-200 flex justify-between text-xl sm:text-2xl font-black text-slate-900">
                <span>Total Amount</span>
                <span className="text-indigo-600">₹{finalPayable.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {/* Direct Button - 52px height minimum */}
            <button
              type="button"
              onClick={() => handleCheckout()}
              disabled={loading}
              className="w-full h-13 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm sm:text-base uppercase tracking-wider rounded-2xl shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2.5 transition active:scale-98 disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Processing Payment via Omnipay...</span>
                </>
              ) : (
                <>
                  <Lock className="w-5 h-5" />
                  <span>Pay ₹{finalPayable.toLocaleString("en-IN")} Now</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 text-sm text-slate-400">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <span>Omnipay 256-bit Encrypted Transaction</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
