"use client";

import React from "react";
import { Search, RotateCcw, Check } from "lucide-react";

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface ProductFilterProps {
  categories: Category[];
  search: string;
  setSearch: (s: string) => void;
  selectedCategory: string;
  setSelectedCategory: (slug: string) => void;
  minPrice: string;
  setMinPrice: (val: string) => void;
  maxPrice: string;
  setMaxPrice: (val: string) => void;
  inStockOnly: boolean;
  setInStockOnly: (val: boolean) => void;
  sort: string;
  setSort: (s: string) => void;
  onReset: () => void;
}

const PRICE_PRESETS = [
  { label: "All Prices", min: "", max: "" },
  { label: "Under ₹25,000", min: "", max: "25000" },
  { label: "₹25,000 – ₹75,000", min: "25000", max: "75000" },
  { label: "₹75,000+", min: "75000", max: "" },
];

export default function ProductFilter({
  categories,
  search,
  setSearch,
  selectedCategory,
  setSelectedCategory,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  inStockOnly,
  setInStockOnly,
  sort,
  setSort,
  onReset,
}: ProductFilterProps) {
  return (
    <div className="border-b border-neutral-200 pb-6 space-y-5">
      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          onClick={() => setSelectedCategory("all")}
          className={`h-11 px-5 rounded-full text-sm font-semibold transition cursor-pointer ${
            selectedCategory === "all"
              ? "bg-[#111111] text-white"
              : "bg-[#f5f5f7] text-neutral-700 hover:bg-neutral-200"
          }`}
        >
          All Hardware
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.slug)}
            className={`h-11 px-5 rounded-full text-sm font-semibold transition cursor-pointer ${
              selectedCategory === cat.slug
                ? "bg-[#111111] text-white"
                : "bg-[#f5f5f7] text-neutral-700 hover:bg-neutral-200"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Filter Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Keyword Filter */}
          <div className="relative w-full sm:w-72">
            <Search className="w-5 h-5 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter catalog..."
              className="w-full h-11 pl-11 pr-4 bg-[#f5f5f7] border border-transparent focus:border-neutral-400 focus:bg-white rounded-xl text-sm sm:text-base text-[#111111] focus:outline-none transition"
            />
          </div>

          {/* Budget Presets */}
          {PRICE_PRESETS.map((preset) => {
            const active = minPrice === preset.min && maxPrice === preset.max;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setMinPrice(preset.min);
                  setMaxPrice(preset.max);
                }}
                className={`h-11 px-4 rounded-xl text-sm font-medium border transition cursor-pointer ${
                  active
                    ? "border-[#111111] bg-white text-[#111111] font-semibold"
                    : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400"
                }`}
              >
                {preset.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setInStockOnly(!inStockOnly)}
            className={`h-11 px-4 rounded-xl border text-sm font-medium flex items-center gap-2 transition cursor-pointer ${
              inStockOnly
                ? "border-[#111111] bg-[#111111] text-white"
                : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400"
            }`}
          >
            {inStockOnly && <Check className="w-[18px] h-[18px]" />}
            <span>In Stock</span>
          </button>
        </div>

        {/* Sort & Reset */}
        <div className="flex items-center gap-3">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="h-11 px-4 rounded-xl border border-neutral-200 bg-white text-sm font-semibold text-[#111111] focus:outline-none cursor-pointer"
          >
            <option value="newest">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>

          <button
            onClick={onReset}
            className="h-11 px-4 text-sm font-semibold text-neutral-500 hover:text-[#111111] rounded-xl hover:bg-[#f5f5f7] transition flex items-center gap-2 cursor-pointer"
            title="Reset filters"
          >
            <RotateCcw className="w-[18px] h-[18px]" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
