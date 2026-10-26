"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Package, Clock, ArrowRight, ShoppingBag, CheckCircle2 } from "lucide-react";

export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && user) {
      fetch("/api/orders")
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) setOrders(data);
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    } else if (!authLoading && !user) {
      setLoading(false);
    }
  }, [user, authLoading]);

  if (authLoading || loading) {
    return (
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-12 animate-pulse space-y-4">
        <div className="h-8 w-48 bg-slate-200 rounded-xl" />
        <div className="h-32 bg-slate-200 rounded-2xl" />
        <div className="h-32 bg-slate-200 rounded-2xl" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto text-center py-24 px-6 space-y-4">
        <h2 className="text-xl font-bold text-slate-800">Please Sign In</h2>
        <p className="text-base text-slate-500">Log in to view your Pranav Tech orders and track deliveries.</p>
        <Link
          href="/login"
          className="inline-block h-12 px-6 bg-indigo-600 text-white font-bold rounded-2xl text-base shadow-md"
        >
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-10 space-y-8">
      <div className="flex items-center justify-between border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <Package className="w-7 h-7 text-indigo-600" />
            <span>My Orders ({orders.length})</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-500 mt-1">Track shipments and view past receipts</p>
        </div>
        <Link
          href="/"
          className="text-sm sm:text-base font-bold text-indigo-600 hover:underline flex items-center gap-2"
        >
          <span>Continue Shopping</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 space-y-4">
          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-slate-800">You have no orders yet</h3>
          <p className="text-sm sm:text-base text-slate-500">Browse Pranav Tech catalog to start shopping!</p>
          <Link
            href="/"
            className="inline-block h-12 px-6 bg-indigo-600 text-white text-sm sm:text-base font-bold rounded-2xl shadow-md"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm sm:text-base font-bold text-slate-900">
                      OD{order.id.slice(0, 10).toUpperCase()}
                    </span>
                    <span className="text-sm font-bold text-emerald-700 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>{order.status}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <Clock className="w-5 h-5" />
                    <span>Placed on {new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-sm text-slate-400 block font-medium">Total Paid</span>
                  <span className="text-xl sm:text-2xl font-black text-slate-900">
                    ₹{order.totalAmount.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {/* Items in order */}
              <div className="space-y-4">
                {order.items.map((item: any) => (
                  <div key={item.id} className="flex items-center gap-4 text-sm sm:text-base">
                    {item.product?.imageUrl && (
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.title}
                        className="w-16 h-16 object-contain bg-slate-50 border border-slate-100 p-2 rounded-xl flex-shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/products/${item.productId}`}
                        className="font-bold text-slate-900 hover:text-indigo-600 truncate block text-base"
                      >
                        {item.product?.title}
                      </Link>
                      <p className="text-sm text-slate-400">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-bold text-slate-900 text-base">
                      ₹{(item.unitPrice * item.quantity).toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100 text-sm text-slate-500 flex flex-wrap items-center justify-between gap-2">
                <span>Deliver to: {order.shippingAddress}</span>
                <span className="text-emerald-700 font-semibold">Standard Express Delivery (Free)</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
