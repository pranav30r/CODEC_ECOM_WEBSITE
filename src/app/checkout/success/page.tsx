"use client";

import React, { useEffect, useState, use } from "react";
import Link from "next/link";
import { CheckCircle2, Package, ArrowRight, Home, Truck, ShieldCheck } from "lucide-react";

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
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-6">
      {/* Flipkart Order Confirmed Banner */}
      <div className="bg-white p-6 rounded-sm border border-slate-200 shadow-xs text-center space-y-3">
        <div className="w-14 h-14 bg-emerald-100 text-[#388e3c] rounded-full flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
          Order Placed Successfully!
        </h1>
        <p className="text-xs text-slate-500 max-w-md mx-auto">
          We&apos;ve sent a confirmation email with invoice and tracking details.
        </p>

        {/* Flipkart Tracking Tracker */}
        <div className="pt-6 border-t border-slate-100 max-w-lg mx-auto">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-700">
            <span className="text-[#388e3c]">Order Confirmed</span>
            <span className="text-[#388e3c]">Packed</span>
            <span className="text-slate-400">Shipped</span>
            <span className="text-slate-400">Delivered</span>
          </div>
          <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-[#388e3c] h-full w-1/2" />
          </div>
          <p className="text-[11px] text-[#388e3c] font-bold mt-2">
            Expected Delivery: Tomorrow by 9:00 PM
          </p>
        </div>
      </div>

      {/* Order Details card */}
      {order && (
        <div className="bg-white rounded-sm border border-slate-200 p-5 shadow-xs space-y-4 text-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase block">
                Order ID
              </span>
              <span className="font-mono font-bold text-slate-900">
                OD{order.id.slice(0, 12).toUpperCase()}
              </span>
            </div>
            <span className="bg-emerald-50 text-[#388e3c] font-bold px-2 py-0.5 rounded border border-emerald-200">
              {order.status}
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">Delivery Address:</span>
              <span className="font-semibold text-slate-800 text-right max-w-sm truncate">
                {order.shippingAddress}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Recipient:</span>
              <span className="font-semibold text-slate-800">{order.customerName}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-100 text-sm">
              <span className="font-bold text-slate-900">Total Paid:</span>
              <span className="font-extrabold text-[#2874f0]">
                ₹{order.totalAmount.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Buttons */}
      <div className="flex items-center justify-center gap-3">
        <Link
          href="/orders"
          className="px-6 py-2.5 bg-[#2874f0] hover:bg-[#1259c7] text-white font-bold rounded-sm text-xs shadow-xs transition"
        >
          View My Orders
        </Link>
        <Link
          href="/"
          className="px-6 py-2.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-bold rounded-sm text-xs transition"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
