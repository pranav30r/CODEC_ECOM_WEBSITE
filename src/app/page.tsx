"use client";

import React, { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import ProductFilter from "@/components/ProductFilter";
import {
  Smartphone,
  Laptop,
  Headphones,
  Watch,
  Tv,
  Sparkles,
  ShieldCheck,
  Truck,
  RotateCcw,
} from "lucide-react";

export default function HomePage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters state
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("newest");

  // Fetch categories
  useEffect(() => {
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setCategories(data);
      })
      .catch(console.error);
  }, []);

  // Fetch filtered products
  useEffect(() => {
    const fetchFiltered = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (search) params.set("search", search);
        if (selectedCategory && selectedCategory !== "all") params.set("category", selectedCategory);
        if (minPrice) params.set("minPrice", minPrice);
        if (maxPrice) params.set("maxPrice", maxPrice);
        if (sort) params.set("sort", sort);

        const res = await fetch(`/api/products?${params.toString()}`);
        const data = await res.json();
        if (Array.isArray(data)) setProducts(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(fetchFiltered, 200);
    return () => clearTimeout(debounceTimer);
  }, [search, selectedCategory, minPrice, maxPrice, sort]);

  const handleReset = () => {
    setSearch("");
    setSelectedCategory("all");
    setMinPrice("");
    setMaxPrice("");
    setSort("newest");
  };

  return (
    <div className="space-y-10 pb-20 pt-8">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 space-y-10">
        {/* 1. Hero Section - Fluid Headline clamp(2.5rem, 5vw, 4.5rem) */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white p-8 sm:p-14 lg:p-16 shadow-2xl border border-slate-800">
          <div className="relative z-10 max-w-4xl space-y-5">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-400/30 text-indigo-300 text-sm font-semibold backdrop-blur-md">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <span>Next-Gen Electronics & High Performance Audio</span>
            </div>

            {/* Fluid clamp typography */}
            <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] font-black tracking-tight leading-[1.1] text-balance">
              Premium Hardware for Creators, Gamers & Engineers.
            </h1>

            {/* 17-20px line-height 1.6 body text */}
            <p className="text-slate-300 text-lg sm:text-xl leading-[1.6] max-w-3xl">
              Curated flagship smartphones, studio-grade acoustics, and professional computing gear. Powered by an Omnipay-standardized multi-gateway architecture.
            </p>
          </div>

          {/* Feature/trust icons: 28-32px inside 44-48px rounded container */}
          <div className="mt-12 pt-8 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm sm:text-base font-semibold text-slate-200">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center flex-shrink-0">
                <Truck className="w-7 h-7" />
              </div>
              <span>Free Express Doorstep Delivery</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <span>1-Year Official Brand Warranty</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center flex-shrink-0">
                <RotateCcw className="w-7 h-7" />
              </div>
              <span>Hassle-Free 7-Day Returns</span>
            </div>
          </div>
        </section>

        {/* 2. Interactive Search & Filters */}
        <section>
          <ProductFilter
            categories={categories}
            search={search}
            setSearch={setSearch}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            minPrice={minPrice}
            setMinPrice={setMinPrice}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            sort={sort}
            setSort={setSort}
            onReset={handleReset}
          />
        </section>

        {/* 3. Catalog Section - Section heading: 28-36px */}
        <section className="space-y-7">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
                <span>Featured Tech Catalog</span>
                <span className="text-sm font-bold bg-indigo-50 text-indigo-700 px-3.5 py-1 rounded-full border border-indigo-200">
                  {products.length} Products Available
                </span>
              </h2>
              <p className="text-sm sm:text-base text-slate-500 mt-1">
                Real-time warehouse stock verified for instant dispatch
              </p>
            </div>
          </div>

          {/* Grid: 1 col on phones, 2 on mobile, 3 on tablet, 4 on laptop, 5 on 1536px+ */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-7">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 animate-pulse space-y-4">
                  <div className="aspect-square bg-slate-100 rounded-2xl" />
                  <div className="h-5 bg-slate-200 rounded w-3/4" />
                  <div className="h-4 bg-slate-100 rounded w-1/2" />
                  <div className="h-12 bg-slate-200 rounded-2xl mt-4" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white p-16 text-center rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-xl font-bold text-slate-800">No matching electronics found</h3>
              <p className="text-sm sm:text-base text-slate-500 max-w-md mx-auto">
                We couldn&apos;t find any items matching your criteria. Try adjusting keywords or clear category filters.
              </p>
              <button
                onClick={handleReset}
                className="h-12 px-6 bg-indigo-600 text-white text-sm sm:text-base font-bold rounded-2xl shadow-lg shadow-indigo-600/25 transition active:scale-95"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-7">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
