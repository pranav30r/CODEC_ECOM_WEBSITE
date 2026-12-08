"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { X, ShoppingCart, Star, CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";

interface QuickViewModalProps {
  product: any | null;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) return null;

  let highlights: string[] = [];
  try {
    highlights = JSON.parse(product.highlights || "[]");
  } catch {
    highlights = [];
  }

  const mrp = Math.round(product.price * 1.25);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-slate-200 grid grid-cols-1 md:grid-cols-12 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-11 h-11 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition cursor-pointer"
          aria-label="Close quick view"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Image */}
        <div className="md:col-span-5 bg-slate-50 p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-slate-100">
          <img src={product.imageUrl} alt={product.title} className="max-h-72 object-contain" />
        </div>

        {/* Details */}
        <div className="md:col-span-7 p-8 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 text-sm">
              <span className="font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-xl border border-indigo-200">
                {product.brand || "Pranav Tech"}
              </span>
              <span className="inline-flex items-center gap-1.5 font-bold text-amber-950 bg-amber-50 px-3 py-1 rounded-xl border border-amber-200">
                <Star className="w-[18px] h-[18px] fill-amber-400 stroke-amber-400" />
                {product.rating.toFixed(1)}
              </span>
              <span className="font-semibold text-emerald-700 flex items-center gap-1">
                <ShieldCheck className="w-[18px] h-[18px]" />
                {product.stock > 0 ? `${product.stock} in stock` : "Out of Stock"}
              </span>
            </div>

            <h2 className="text-2xl font-extrabold text-slate-900 leading-snug pr-8">{product.title}</h2>
            <p className="text-base text-slate-600 leading-relaxed">{product.description}</p>

            {highlights.length > 0 && (
              <ul className="space-y-1.5 pt-1">
                {highlights.slice(0, 4).map((hl, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex items-baseline gap-3 pt-2">
              <span className="text-3xl font-black text-slate-900">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              <span className="text-base text-slate-400 line-through">
                ₹{mrp.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
            <div className="flex items-center border border-slate-200 rounded-2xl bg-slate-50 h-12 overflow-hidden">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="px-4 h-full font-bold text-slate-700 hover:bg-slate-200 cursor-pointer"
              >
                -
              </button>
              <span className="px-4 font-bold text-base">{qty}</span>
              <button
                onClick={() => setQty(Math.min(product.stock || 1, qty + 1))}
                className="px-4 h-full font-bold text-slate-700 hover:bg-slate-200 cursor-pointer"
              >
                +
              </button>
            </div>

            <button
              onClick={() => {
                addToCart(product, qty);
                onClose();
              }}
              disabled={product.stock <= 0}
              className="flex-1 h-12 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl text-base flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 cursor-pointer disabled:opacity-40"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Add to Cart</span>
            </button>

            <Link
              href={`/products/${product.id}`}
              onClick={onClose}
              className="h-12 px-5 border border-slate-300 hover:bg-slate-50 text-slate-800 font-bold rounded-2xl text-sm flex items-center gap-1.5"
            >
              <span>Full Specs</span>
              <ArrowRight className="w-[18px] h-[18px]" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
