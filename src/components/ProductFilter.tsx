"use client";

import React from "react";
import { Search, RotateCcw } from "lucide-react";

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface ProductFilterProps {
  categories: Category[];
  search: string;
  setSearch: (val: string) => void;
  selectedCategory: string;
  setSelectedCategory: (val: string) => void;
  minPrice: string;
  setMinPrice: (val: string) => void;
  maxPrice: string;
  setMaxPrice: (val: string) => void;
  sort: string;
  setSort: (val: string) => void;
  onReset: () => void;
}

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
  sort,
  setSort,
  onReset,
}: ProductFilterProps) {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200/90 p-6 space-y-6">
      {/* Search Input - 48-52px Tall */}
      <div className="relative">
        <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter by keyword, model, or technical feature..."
          className="w-full h-12 pl-12 pr-20 bg-slate-50 border border-slate-200 rounded-2xl text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all text-slate-800"
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-500 hover:text-slate-800 bg-slate-200 px-3.5 py-1.5 rounded-xl transition"
          >
            Clear
          </button>
        )}
      </div>

      {/* Filter Row: Category pills & Sort options */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
        {/* Category Pills - 40-44px tall with px-5 */}
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-sm font-bold text-slate-400 uppercase tracking-wider mr-1">
            Category:
          </span>
          <button
            onClick={() => setSelectedCategory("all")}
            className={`h-11 px-5 rounded-2xl text-sm font-semibold transition-all flex items-center justify-center cursor-pointer ${
              selectedCategory === "all"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/25"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            All Products
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`h-11 px-5 rounded-2xl text-sm font-semibold transition-all flex items-center justify-center cursor-pointer ${
                selectedCategory === cat.slug
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/25"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Sort & Reset Controls */}
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">
            Sort:
          </span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="h-11 px-4 rounded-2xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer"
          >
            <option value="newest">Featured Arrivals</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>

          <button
            onClick={onReset}
            className="h-11 px-4 text-sm font-bold text-slate-500 hover:text-red-600 rounded-2xl hover:bg-red-50 transition-colors flex items-center gap-2 cursor-pointer border border-transparent hover:border-red-200"
            title="Reset All Filters"
          >
            <RotateCcw className="w-[18px] h-[18px]" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
