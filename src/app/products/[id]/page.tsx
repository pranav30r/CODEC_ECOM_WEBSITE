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
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-12 animate-pulse space-y-6">
        <div className="h-5 w-48 bg-slate-200 rounded-xl" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="aspect-square bg-slate-200 rounded-3xl" />
          <div className="space-y-6">
            <div className="h-10 bg-slate-200 rounded-xl w-3/4" />
            <div className="h-12 bg-slate-200 rounded-xl w-1/3" />
            <div className="h-32 bg-slate-100 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-md mx-auto text-center py-24 space-y-4">
        <h2 className="text-xl font-bold text-slate-800">Product Not Found</h2>
        <p className="text-base text-slate-500">The product you are looking for may have been removed or is unavailable.</p>
        <Link href="/" className="inline-block h-12 px-6 bg-indigo-600 text-white text-base font-bold rounded-2xl shadow-md">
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
    <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-10 space-y-8">
      {/* Breadcrumb - 14px font */}
      <div className="text-sm text-slate-500 flex items-center gap-2">
        <Link href="/" className="hover:text-indigo-600 font-medium">
          Store
        </Link>
        <ChevronRight className="w-5 h-5 text-slate-400" />
        <span>{product.category?.name || "Hardware"}</span>
        <ChevronRight className="w-5 h-5 text-slate-400" />
        <span className="text-slate-800 font-semibold truncate max-w-sm">{product.title}</span>
      </div>

      {/* Main Split Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Left Column: Image Showcase */}
        <div className="md:col-span-6 bg-white rounded-3xl border border-slate-200/90 p-8 sm:p-12 shadow-sm flex flex-col items-center justify-center">
          <div className="relative aspect-square w-full max-w-lg flex items-center justify-center">
            <img
              src={product.imageUrl}
              alt={product.title}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        </div>

        {/* Right Column: Information & Actions */}
        <div className="md:col-span-6 space-y-7">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1.5 font-bold text-amber-950 bg-amber-50 px-3.5 py-1 rounded-full border border-amber-200/80">
                <Star className="w-[18px] h-[18px] fill-amber-400 stroke-amber-400" />
                <span>{product.rating.toFixed(1)}</span>
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-500 font-medium">Verified Customer Feedback</span>
            </div>

            {/* Title: 24-32px */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {product.title}
            </h1>

            {/* Price: 30-36px bold */}
            <div className="pt-3 flex items-baseline gap-4">
              <span className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              <span className="text-lg sm:text-xl text-slate-400 line-through">
                ₹{mrp.toLocaleString("en-IN")}
              </span>
              <span className="text-sm font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Save {discountPercent}%
              </span>
            </div>
          </div>

          {/* Description: 16-18px body */}
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed border-t border-slate-100 pt-5">
            {product.description}
          </p>

          {/* Quantity Selector - 48px height */}
          <div className="flex items-center gap-5 pt-2">
            <span className="text-sm font-bold text-slate-700 uppercase tracking-wider">
              Quantity:
            </span>
            <div className="flex items-center border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm h-12">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="h-full px-4 hover:bg-slate-100 text-slate-700 font-bold transition cursor-pointer text-base"
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="px-5 text-base font-bold text-slate-900">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                className="h-full px-4 hover:bg-slate-100 text-slate-700 font-bold transition cursor-pointer text-base"
                disabled={quantity >= product.stock}
              >
                +
              </button>
            </div>
            <span className="text-sm text-slate-500 font-medium">
              ({product.stock} units currently in warehouse)
            </span>
          </div>

          {/* Action CTAs - 52px height, 16px text, 20px icons */}
          <div className="grid grid-cols-2 gap-4 pt-3">
            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className={`h-13 sm:h-14 px-6 rounded-2xl font-bold text-sm sm:text-base uppercase flex items-center justify-center gap-2.5 transition-all shadow-xl cursor-pointer ${
                added
                  ? "bg-emerald-600 text-white shadow-emerald-500/25"
                  : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/30 active:scale-98"
              } disabled:opacity-40`}
            >
              {added ? (
                <>
                  <Check className="w-5 h-5" />
                  <span>Added to Cart!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>

            <button
              onClick={handleBuyNow}
              disabled={product.stock <= 0}
              className="h-13 sm:h-14 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base uppercase rounded-2xl flex items-center justify-center gap-2.5 shadow-xl shadow-emerald-600/30 transition active:scale-98 disabled:opacity-40 cursor-pointer"
            >
              <Zap className="w-5 h-5 fill-white" />
              <span>Buy Now</span>
            </button>
          </div>

          {/* Delivery & Pincode */}
          <div className="pt-6 border-t border-slate-100 space-y-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold text-slate-600">Pincode Delivery:</span>
              <div className="flex items-center border border-slate-200 rounded-2xl overflow-hidden bg-white h-12">
                <MapPin className="w-5 h-5 text-slate-400 ml-3.5" />
                <input
                  type="text"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-32 px-3 text-base font-semibold focus:outline-none"
                />
                <button
                  onClick={() => setPincodeChecked(true)}
                  className="h-full px-5 text-indigo-600 font-bold hover:bg-indigo-50 text-sm transition cursor-pointer"
                >
                  Verify
                </button>
              </div>
            </div>
            {pincodeChecked && (
              <p className="text-emerald-700 font-semibold text-sm sm:text-base flex items-center gap-2">
                <Truck className="w-5 h-5" />
                <span>Express Free Doorstep Delivery Available by Tomorrow Evening</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
