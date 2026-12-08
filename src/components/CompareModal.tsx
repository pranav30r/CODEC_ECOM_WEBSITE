"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { X, ShoppingCart, Star } from "lucide-react";

interface CompareModalProps {
  products: any[];
  isOpen: boolean;
  onClose: () => void;
  onRemove: (productId: string) => void;
}

export default function CompareModal({ products, isOpen, onClose, onRemove }: CompareModalProps) {
  const { addToCart } = useCart();

  if (!isOpen || products.length === 0) return null;

  const parsedSpecs = products.map((p) => {
    try {
      return JSON.parse(p.specs || "{}") as Record<string, string>;
    } catch {
      return {};
    }
  });

  const allKeys = Array.from(new Set(parsedSpecs.flatMap((s) => Object.keys(s))));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col">
        <div className="bg-[#0f172a] text-white px-8 py-5 flex items-center justify-between border-b border-slate-800">
          <div>
            <h2 className="text-xl font-bold">Compare Hardware Specifications</h2>
            <p className="text-sm text-slate-400">Side-by-side comparison ({products.length} items)</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-xl transition cursor-pointer"
            aria-label="Close comparison"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="overflow-auto p-6">
          <table className="w-full text-left border-collapse text-sm sm:text-base">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="py-4 px-4 font-bold text-slate-500 w-44">Feature</th>
                {products.map((p) => (
                  <th key={p.id} className="py-4 px-4 align-top min-w-[210px]">
                    <div className="flex flex-col gap-3 relative">
                      <button
                        onClick={() => onRemove(p.id)}
                        className="self-end text-sm text-slate-400 hover:text-red-500 font-semibold cursor-pointer"
                      >
                        Remove
                      </button>
                      <img src={p.imageUrl} alt={p.title} className="h-28 object-contain mx-auto" />
                      <Link
                        href={`/products/${p.id}`}
                        onClick={onClose}
                        className="font-bold text-slate-900 hover:text-indigo-600 line-clamp-2"
                      >
                        {p.title}
                      </Link>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3.5 px-4 font-bold text-slate-600">Price</td>
                {products.map((p) => (
                  <td key={p.id} className="py-3.5 px-4 font-black text-indigo-600 text-lg">
                    ₹{p.price.toLocaleString("en-IN")}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-bold text-slate-600">Brand</td>
                {products.map((p) => (
                  <td key={p.id} className="py-3.5 px-4 font-semibold text-slate-800">
                    {p.brand || "Pranav Tech"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-bold text-slate-600">Rating</td>
                {products.map((p) => (
                  <td key={p.id} className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1.5 font-bold text-amber-950 bg-amber-50 px-3 py-1 rounded-xl">
                      <Star className="w-[18px] h-[18px] fill-amber-400 stroke-amber-400" />
                      {p.rating.toFixed(1)}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-bold text-slate-600">Stock</td>
                {products.map((p) => (
                  <td key={p.id} className="py-3.5 px-4 font-semibold">
                    {p.stock > 0 ? (
                      <span className="text-emerald-600">{p.stock} units available</span>
                    ) : (
                      <span className="text-red-500">Out of Stock</span>
                    )}
                  </td>
                ))}
              </tr>
              {allKeys.map((key) => (
                <tr key={key}>
                  <td className="py-3.5 px-4 font-bold text-slate-600">{key.replace(/_/g, " ")}</td>
                  {parsedSpecs.map((specObj, idx) => (
                    <td key={idx} className="py-3.5 px-4 text-slate-700">
                      {specObj[key] || "—"}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="py-4 px-4" />
                {products.map((p) => (
                  <td key={p.id} className="py-4 px-4">
                    <button
                      onClick={() => addToCart(p, 1)}
                      disabled={p.stock <= 0}
                      className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40"
                    >
                      <ShoppingCart className="w-5 h-5" />
                      <span>Add to Cart</span>
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
