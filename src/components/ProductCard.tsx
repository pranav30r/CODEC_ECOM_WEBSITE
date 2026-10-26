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
    <div className="group bg-white rounded-2xl border border-slate-200/90 hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300 flex flex-col overflow-hidden p-6 relative">
      {/* Product Image Showcase */}
      <Link
        href={`/products/${product.id}`}
        className="relative aspect-square overflow-hidden mb-5 bg-slate-50 rounded-2xl p-4 flex items-center justify-center border border-slate-100 group-hover:bg-slate-100/60 transition-colors"
      >
        <img
          src={product.imageUrl}
          alt={product.title}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />

        {product.category && (
          <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-slate-800 text-sm font-bold px-3.5 py-1.5 rounded-xl border border-slate-200/80 shadow-sm">
            {product.category.name}
          </span>
        )}

        {product.stock <= 0 && (
          <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center rounded-2xl">
            <span className="bg-red-500 text-white font-bold text-sm uppercase tracking-wider px-4 py-2 rounded-xl shadow-lg">
              Out of Stock
            </span>
          </div>
        )}
      </Link>

      {/* Info Container */}
      <div className="flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          {/* Rating and Verified Badge */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1.5 font-bold text-amber-950 bg-amber-50 px-3 py-1 rounded-xl border border-amber-200/70">
              <Star className="w-[18px] h-[18px] fill-amber-400 stroke-amber-400" />
              <span>{product.rating.toFixed(1)}</span>
            </div>

            <span className="font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-xl border border-emerald-200/70 flex items-center gap-1.5">
              <ShieldCheck className="w-[18px] h-[18px]" />
              <span>Verified Tech</span>
            </span>
          </div>

          {/* Title - 16-18px semibold */}
          <Link href={`/products/${product.id}`}>
            <h3 className="font-semibold text-slate-900 text-base sm:text-lg leading-snug line-clamp-2 group-hover:text-indigo-600 transition-colors">
              {product.title}
            </h3>
          </Link>

          {/* Description - 14px minimum */}
          <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Pricing & CTA Button */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              <span className="text-sm sm:text-base text-slate-400 line-through">
                ₹{mrp.toLocaleString("en-IN")}
              </span>
            </div>
            <span className="text-sm font-bold text-emerald-600 block mt-0.5">
              Save {discountPercent}% today
            </span>
          </div>

          {/* Primary CTA - 48px height minimum */}
          <button
            onClick={() => addToCart(product, 1)}
            disabled={product.stock <= 0}
            className={`h-12 px-5 rounded-2xl font-bold text-sm sm:text-base flex items-center gap-2.5 transition-all ${
              inCart
                ? "bg-emerald-50 text-emerald-700 border-2 border-emerald-300"
                : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/25 active:scale-95"
            } disabled:opacity-40 disabled:pointer-events-none cursor-pointer`}
            title={inCart ? "In cart" : "Add to cart"}
          >
            {inCart ? (
              <>
                <Check className="w-5 h-5" />
                <span>({inCart.quantity})</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
