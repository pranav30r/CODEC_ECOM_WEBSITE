"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { Star, ShoppingBag, Check, ShieldCheck } from "lucide-react";

interface ProductCardProps {
  product: {
    id: string;
    title: string;
    description: string;
    price: number;
    stock: number;
    imageUrl: string;
    rating: number;
    category?: { name: string; slug: string };
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, items } = useCart();
  const inCart = items.find((item) => item.id === product.id);

  const mrp = Math.round(product.price * 1.25);
  const discountPercent = Math.round(((mrp - product.price) / mrp) * 100);

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/90 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 flex flex-col overflow-hidden p-4 relative">
      {/* Product Image Showcase */}
      <Link
        href={`/products/${product.id}`}
        className="relative aspect-square overflow-hidden mb-4 bg-slate-50/80 rounded-xl p-3 flex items-center justify-center border border-slate-100"
      >
        <img
          src={product.imageUrl}
          alt={product.title}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />

        {product.category && (
          <span className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-md text-slate-700 text-[10px] font-bold px-2.5 py-1 rounded-full border border-slate-200/80 shadow-xs">
            {product.category.name}
          </span>
        )}

        {product.stock <= 0 && (
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center rounded-xl">
            <span className="bg-red-500 text-white font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow">
              Sold Out
            </span>
          </div>
        )}
      </Link>

      {/* Info Container */}
      <div className="flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          {/* Rating and Warranty Tag */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1 font-bold text-amber-500 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200/60">
              <Star className="w-3 h-3 fill-amber-400 stroke-amber-400" />
              <span className="text-[11px] text-amber-900">{product.rating.toFixed(1)}</span>
            </div>

            <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              <span>Verified</span>
            </span>
          </div>

          {/* Title */}
          <Link href={`/products/${product.id}`}>
            <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2 group-hover:text-indigo-600 transition-colors">
              {product.title}
            </h3>
          </Link>

          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Pricing & CTA Button */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-black text-slate-900">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              <span className="text-xs text-slate-400 line-through">
                ₹{mrp.toLocaleString("en-IN")}
              </span>
            </div>
            <span className="text-[11px] font-bold text-emerald-600 block">
              Save {discountPercent}% today
            </span>
          </div>

          <button
            onClick={() => addToCart(product, 1)}
            disabled={product.stock <= 0}
            className={`p-2.5 rounded-xl font-bold flex items-center gap-1.5 transition-all ${
              inCart
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/20 active:scale-95"
            } disabled:opacity-40 disabled:pointer-events-none`}
            title={inCart ? "In cart" : "Add to cart"}
          >
            {inCart ? (
              <>
                <Check className="w-4 h-4" />
                <span className="text-xs">({inCart.quantity})</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span className="text-xs">Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
