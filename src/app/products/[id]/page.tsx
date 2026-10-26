"use client";

import React, { useEffect, useState, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import {
  Star,
  ShoppingBag,
  Zap,
  Tag,
  MapPin,
  Truck,
  ShieldCheck,
  RotateCcw,
  ChevronRight,
  Check,
} from "lucide-react";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState("560103");
  const [pincodeChecked, setPincodeChecked] = useState(true);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch(`/api/products/${resolvedParams.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (!data.error) setProduct(data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [resolvedParams.id]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 animate-pulse space-y-6">
        <div className="h-4 w-40 bg-slate-200 rounded" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="aspect-square bg-slate-200 rounded-3xl" />
          <div className="space-y-4">
            <div className="h-8 bg-slate-200 rounded w-3/4" />
            <div className="h-12 bg-slate-200 rounded w-1/3" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-md mx-auto text-center py-20 space-y-3">
        <h2 className="text-lg font-bold text-slate-800">Product Not Found</h2>
        <Link href="/" className="inline-block px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-xl">
          Return to Storefront
        </Link>
      </div>
    );
  }

  const mrp = Math.round(product.price * 1.25);
  const discountPercent = Math.round(((mrp - product.price) / mrp) * 100);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    router.push("/checkout");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Breadcrumb */}
      <div className="text-xs text-slate-500 flex items-center gap-2">
        <Link href="/" className="hover:text-indigo-600 font-medium">
          Store
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span>{product.category?.name || "Hardware"}</span>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-800 font-semibold truncate max-w-xs">{product.title}</span>
      </div>

      {/* Main Split Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        {/* Left Column: Image Showcase */}
        <div className="md:col-span-6 bg-white rounded-3xl border border-slate-200/90 p-8 shadow-sm flex flex-col items-center justify-center">
          <div className="relative aspect-square w-full max-w-md flex items-center justify-center">
            <img
              src={product.imageUrl}
              alt={product.title}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        </div>

        {/* Right Column: Information & Actions */}
        <div className="md:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 font-bold text-amber-900 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200/80">
                <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
                <span>{product.rating.toFixed(1)}</span>
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-500 font-medium">Verified Customer Feedback</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
              {product.title}
            </h1>

            {/* Price section */}
            <div className="pt-2 flex items-baseline gap-3">
              <span className="text-3xl font-black text-slate-900">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              <span className="text-base text-slate-400 line-through">
                ₹{mrp.toLocaleString("en-IN")}
              </span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                {discountPercent}% OFF
              </span>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
            {product.description}
          </p>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
              Quantity:
            </span>
            <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-white shadow-xs">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3.5 py-1.5 hover:bg-slate-100 text-slate-700 font-bold transition"
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="px-4 text-xs font-bold text-slate-900">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                className="px-3.5 py-1.5 hover:bg-slate-100 text-slate-700 font-bold transition"
                disabled={quantity >= product.stock}
              >
                +
              </button>
            </div>
            <span className="text-xs text-slate-400 font-medium">
              ({product.stock} units currently in warehouse)
            </span>
          </div>

          {/* Action CTAs */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className={`py-3.5 px-4 rounded-xl font-bold text-xs uppercase flex items-center justify-center gap-2 transition-all shadow-md ${
                added
                  ? "bg-emerald-600 text-white shadow-emerald-500/20"
                  : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/25 active:scale-95"
              } disabled:opacity-40`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>

            <button
              onClick={handleBuyNow}
              disabled={product.stock <= 0}
              className="py-3.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase rounded-xl flex items-center justify-center gap-2 shadow-md shadow-emerald-600/25 transition active:scale-95 disabled:opacity-40"
            >
              <Zap className="w-4 h-4 fill-white" />
              <span>Buy Now</span>
            </button>
          </div>

          {/* Delivery & Pincode */}
          <div className="pt-4 border-t border-slate-100 space-y-3 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-bold text-slate-500">Pincode Delivery:</span>
              <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-white">
                <MapPin className="w-3.5 h-3.5 text-slate-400 ml-3" />
                <input
                  type="text"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-24 px-2 py-1.5 text-xs font-semibold focus:outline-none"
                />
                <button
                  onClick={() => setPincodeChecked(true)}
                  className="px-3 py-1.5 text-indigo-600 font-bold hover:bg-indigo-50 text-[11px]"
                >
                  Verify
                </button>
              </div>
            </div>
            {pincodeChecked && (
              <p className="text-emerald-700 font-semibold flex items-center gap-1.5">
                <Truck className="w-4 h-4" />
                <span>Express Free Delivery Available by Tomorrow Evening</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
