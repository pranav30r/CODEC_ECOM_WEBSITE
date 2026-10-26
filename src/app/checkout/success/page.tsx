"use client";

import React, { useEffect, useState, use } from "react";
import Link from "next/link";
import { CheckCircle2, Package, ArrowRight, Home, Truck, ShieldCheck, ShoppingBag } from "lucide-react";

export default function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order_id?: string; session_id?: string }>;
}) {
  const resolvedParams = use(searchParams);
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (resolvedParams.order_id) {
      fetch(`/api/orders?id=${resolvedParams.order_id}`)
        .then((res) => res.json())
        .then((data) => {
          if (data && !data.error) setOrder(data);
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [resolvedParams.order_id]);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-8">
      {/* Order Confirmed Banner */}
      <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/80 shadow-sm text-center space-y-4">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Order Placed Successfully!
        </h1>
        <p className="text-base text-slate-600 max-w-lg mx-auto leading-relaxed">
          Thank you for choosing Pranav Tech. We&apos;ve sent an order confirmation along with your invoice to your email.
        </p>

        {/* Tracking Tracker */}
        <div className="pt-8 border-t border-slate-100 max-w-xl mx-auto">
          <div className="flex items-center justify-between text-sm sm:text-base font-bold text-slate-700">
            <span className="text-emerald-600 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" />
              Confirmed
            </span>
            <span className="text-emerald-600">Packed</span>
            <span className="text-slate-400">Shipped</span>
            <span className="text-slate-400">Delivered</span>
          </div>
          <div className="w-full bg-slate-100 h-2.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-emerald-500 h-full w-1/2 rounded-full" />
          </div>
          <p className="text-sm font-semibold text-emerald-600 mt-3">
            Estimated Delivery: Within 24-48 business hours
          </p>
        </div>
      </div>

      {/* Order Details card */}
      {order && (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-5 gap-3">
            <div>
              <span className="text-sm font-bold text-slate-400 uppercase tracking-wider block">
                Order Identifier
              </span>
              <span className="font-mono font-bold text-base sm:text-lg text-slate-900">
                OD-{order.id.slice(0, 12).toUpperCase()}
              </span>
            </div>
            <div>
              <span className="bg-emerald-50 text-emerald-700 font-bold px-3.5 py-1.5 rounded-xl border border-emerald-200 text-sm">
                Status: {order.status}
              </span>
            </div>
          </div>

          <div className="space-y-4 text-base">
            <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b border-slate-50 gap-1">
              <span className="text-slate-500 font-medium">Delivery Address</span>
              <span className="font-semibold text-slate-800 sm:text-right max-w-md">
                {order.shippingAddress}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-50">
              <span className="text-slate-500 font-medium">Customer</span>
              <span className="font-semibold text-slate-800">{order.customerName}</span>
            </div>
            <div className="flex justify-between pt-3 text-lg font-bold">
              <span className="text-slate-900">Total Paid</span>
              <span className="text-2xl font-black text-indigo-600">
                ₹{order.totalAmount.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
        <Link
          href="/orders"
          className="w-full sm:w-auto h-12 px-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl text-base shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 transition"
        >
          <Package className="w-5 h-5" />
          <span>View My Orders</span>
        </Link>
        <Link
          href="/"
          className="w-full sm:w-auto h-12 px-8 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-bold rounded-2xl text-base transition flex items-center justify-center gap-2"
        >
          <ShoppingBag className="w-5 h-5" />
          <span>Continue Shopping</span>
        </Link>
      </div>
    </div>
  );
}
