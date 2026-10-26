"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Package, Clock, ArrowRight, ShoppingCart, CheckCircle2 } from "lucide-react";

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
      <div className="max-w-5xl mx-auto px-4 py-8 animate-pulse space-y-3">
        <div className="h-6 w-36 bg-slate-200 rounded" />
        <div className="h-28 bg-slate-200 rounded" />
        <div className="h-28 bg-slate-200 rounded" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto text-center py-20 px-4 space-y-3">
        <h2 className="text-lg font-bold text-slate-800">Please Sign In</h2>
        <p className="text-xs text-slate-500">Log in to view your Flipkart orders and track deliveries.</p>
        <Link
          href="/login"
          className="inline-block px-6 py-2 bg-[#2874f0] text-white font-bold rounded-sm text-xs"
        >
          Login
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-6 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div>
          <h1 className="text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Package className="w-5 h-5 text-[#2874f0]" />
            <span>My Orders ({orders.length})</span>
          </h1>
          <p className="text-xs text-slate-500">Track shipments and view past invoices</p>
        </div>
        <Link
          href="/"
          className="text-xs font-bold text-[#2874f0] hover:underline flex items-center gap-1"
        >
          <span>Continue Shopping</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-sm border border-slate-200 space-y-3">
          <div className="w-12 h-12 bg-blue-50 text-[#2874f0] rounded-full flex items-center justify-center mx-auto">
            <ShoppingCart className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-slate-800">You have no orders</h3>
          <p className="text-xs text-slate-500">Browse Flipkart catalog to start shopping!</p>
          <Link
            href="/"
            className="inline-block px-5 py-2 bg-[#2874f0] text-white text-xs font-bold rounded-sm"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-sm border border-slate-200 p-4 shadow-xs space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-slate-900">
                    OD{order.id.slice(0, 10).toUpperCase()}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Placed on {new Date(order.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#388e3c] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{order.status === "PAID" ? "Confirmed / Ready to Ship" : order.status}</span>
                  </span>
                  <span className="text-xs font-extrabold text-slate-900 ml-3">
                    ₹{order.totalAmount.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {/* Items */}
              <div className="space-y-3">
                {order.items.map((item: any) => (
                  <div key={item.id} className="flex items-center gap-3 text-xs">
                    {item.product?.imageUrl && (
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.title}
                        className="w-12 h-12 object-contain bg-slate-50 border border-slate-100 p-1 flex-shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/products/${item.productId}`}
                        className="font-bold text-slate-900 hover:text-[#2874f0] truncate block"
                      >
                        {item.product?.title}
                      </Link>
                      <p className="text-[11px] text-slate-400">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-bold text-slate-900">
                      ₹{(item.unitPrice * item.quantity).toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 flex justify-between">
                <span>Deliver to: {order.shippingAddress}</span>
                <span className="text-[#388e3c] font-semibold">Standard Delivery (Free)</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
