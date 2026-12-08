"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Star, ShoppingBag, Check, Heart, Eye, GitCompare } from "lucide-react";

interface ProductCardProps {
  product: any;
  onQuickView?: (product: any) => void;
  onToggleCompare?: (product: any) => void;
  isCompared?: boolean;
}

export default function ProductCard({
  product,
  onQuickView,
  onToggleCompare,
  isCompared = false,
}: ProductCardProps) {
  const { addToCart, items } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const inCart = items.some((i) => i.id === product.id);
  const wishlisted = isInWishlist(product.id);
  const mrp = Math.round(product.price * 1.25);
  const reviewCount = product._count?.reviews || 0;

  return (
    <div className="group bg-white rounded-2xl border border-neutral-200 hover:border-neutral-400 transition-colors duration-200 flex flex-col p-5 relative">
      {/* Top Right Utility Icons */}
      <div className="absolute top-7 right-7 z-10 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          className={`w-10 h-10 rounded-full border flex items-center justify-center transition cursor-pointer ${
            wishlisted
              ? "bg-white border-neutral-300 text-rose-600"
              : "bg-white/90 border-neutral-200 text-neutral-500 hover:text-[#111111]"
          }`}
          title={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
          aria-label="Toggle wishlist"
        >
          <Heart className={`w-5 h-5 ${wishlisted ? "fill-rose-600" : ""}`} />
        </button>

        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="w-10 h-10 rounded-full bg-white/90 border border-neutral-200 text-neutral-500 hover:text-[#111111] flex items-center justify-center transition cursor-pointer opacity-0 group-hover:opacity-100"
            title="Quick View"
            aria-label="Quick View"
          >
            <Eye className="w-5 h-5" />
          </button>
        )}

        {onToggleCompare && (
          <button
            type="button"
            onClick={() => onToggleCompare(product)}
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition cursor-pointer ${
              isCompared
                ? "bg-[#111111] border-[#111111] text-white opacity-100"
                : "bg-white/90 border-neutral-200 text-neutral-500 hover:text-[#111111] opacity-0 group-hover:opacity-100"
            }`}
            title={isCompared ? "Remove from compare" : "Compare"}
            aria-label="Compare product"
          >
            <GitCompare className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Clean Studio Image Well */}
      <Link
        href={`/products/${product.id}`}
        className="relative aspect-square w-full mb-5 rounded-xl bg-[#f5f5f7] p-6 overflow-hidden flex items-center justify-center"
      >
        <img
          src={product.imageUrl}
          alt={product.title}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />

        {product.badge && (
          <span className="absolute top-3 left-3 bg-white text-[#111111] text-sm font-semibold px-3 py-1 rounded-lg border border-neutral-200">
            {product.badge}
          </span>
        )}

        {product.stock <= 0 && (
          <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
            <span className="bg-[#111111] text-white font-semibold text-sm px-4 py-2 rounded-lg">
              Out of Stock
            </span>
          </div>
        )}
      </Link>

      {/* Product Info */}
      <div className="flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm text-neutral-500">
            <span className="font-semibold uppercase tracking-wider">
              {product.brand || "Pranav Tech"}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#111111]">
              <Star className="w-[18px] h-[18px] fill-[#111111] stroke-[#111111]" />
              <span>{product.rating.toFixed(1)}</span>
              {reviewCount > 0 && (
                <span className="text-neutral-400 font-normal">({reviewCount})</span>
              )}
            </span>
          </div>

          <Link href={`/products/${product.id}`}>
            <h3 className="font-semibold text-[#111111] text-base sm:text-lg leading-snug line-clamp-2 hover:underline underline-offset-4">
              {product.title}
            </h3>
          </Link>

          <p className="text-sm text-neutral-500 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price & Action */}
        <div className="pt-4 border-t border-neutral-100 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2.5">
              <span className="text-xl sm:text-2xl font-bold text-[#111111] tracking-tight">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              <span className="text-sm text-neutral-400 line-through">
                ₹{mrp.toLocaleString("en-IN")}
              </span>
            </div>
            {product.stock > 0 && product.stock <= 15 && (
              <span className="text-sm font-semibold text-amber-700">
                Only {product.stock} left
              </span>
            )}
          </div>

          <button
            onClick={() => addToCart(product, 1)}
            disabled={product.stock <= 0}
            className={`w-full h-12 px-5 rounded-xl font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition cursor-pointer ${
              inCart
                ? "bg-[#f5f5f7] text-[#111111] border border-neutral-300"
                : "bg-[#111111] hover:bg-neutral-800 text-white"
            } disabled:opacity-40 disabled:pointer-events-none`}
          >
            {inCart ? (
              <>
                <Check className="w-5 h-5" />
                <span>In Bag</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5" />
                <span>Add to Bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
