"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ProductFilter from "@/components/ProductFilter";
import QuickViewModal from "@/components/QuickViewModal";
import CompareModal from "@/components/CompareModal";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import {
  ShoppingBag,
  ArrowRight,
  GitCompare,
  ChevronLeft,
  ChevronRight,
  Smartphone,
  Laptop,
  Headphones,
  Watch,
  Cpu,
} from "lucide-react";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  mobiles: <Smartphone className="w-6 h-6" />,
  electronics: <Laptop className="w-6 h-6" />,
  audio: <Headphones className="w-6 h-6" />,
  wearables: <Watch className="w-6 h-6" />,
  appliances: <Cpu className="w-6 h-6" />,
};

const BRANDS = ["all", "Apple", "Samsung", "Sony", "ASUS", "OnePlus", "Garmin", "Keychron", "Logitech", "Dyson"];

function StorefrontContent() {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category") || "all";

  const { addToCart } = useCart();
  const { showToast } = useToast();

  const [products, setProducts] = useState<any[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(urlCategory);
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState("newest");

  const [quickViewProduct, setQuickViewProduct] = useState<any | null>(null);
  const [compareList, setCompareList] = useState<any[]>([]);
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [recentlyViewed, setRecentlyViewed] = useState<any[]>([]);

  useEffect(() => {
    setSelectedCategory(urlCategory);
  }, [urlCategory]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("pranav_recent") || "[]");
      if (Array.isArray(saved)) setRecentlyViewed(saved);
    } catch {}
  }, []);

  useEffect(() => {
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setCategories(data);
      })
      .catch(console.error);

    fetch("/api/products?featured=true")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setFeaturedProducts(data);
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (featuredProducts.length <= 1) return;
    const interval = setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % featuredProducts.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [featuredProducts.length]);

  useEffect(() => {
    const fetchFiltered = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (search) params.set("search", search);
        if (selectedCategory && selectedCategory !== "all") params.set("category", selectedCategory);
        if (selectedBrand && selectedBrand !== "all") params.set("brand", selectedBrand);
        if (minPrice) params.set("minPrice", minPrice);
        if (maxPrice) params.set("maxPrice", maxPrice);
        if (inStockOnly) params.set("inStock", "true");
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

    const debounceTimer = setTimeout(fetchFiltered, 160);
    return () => clearTimeout(debounceTimer);
  }, [search, selectedCategory, selectedBrand, minPrice, maxPrice, inStockOnly, sort]);

  const handleReset = () => {
    setSearch("");
    setSelectedCategory("all");
    setSelectedBrand("all");
    setMinPrice("");
    setMaxPrice("");
    setInStockOnly(false);
    setSort("newest");
  };

  const handleToggleCompare = (product: any) => {
    setCompareList((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) return prev.filter((p) => p.id !== product.id);
      if (prev.length >= 3) {
        showToast("Compare up to 3 products at once", "info");
        return prev;
      }
      showToast(`Added ${product.title} to compare`, "info");
      return [...prev, product];
    });
  };

  const spotlight = featuredProducts[spotlightIndex];

  return (
    <div className="pb-24">
      {/* 1. Asymmetric Studio Bento Hero */}
      {spotlight && (
        <section className="max-w-[1600px] mx-auto px-6 lg:px-12 pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left 8 Cols: Deep Matte Studio Flagship Stage */}
            <div className="lg:col-span-8 bg-[#0d0d10] text-white rounded-3xl p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden min-h-[440px]">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center flex-1">
                <div className="md:col-span-7 space-y-5 z-10">
                  <div className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.18em] text-neutral-400">
                    <span>{spotlight.brand}</span>
                    <span>·</span>
                    <span className="text-white">{spotlight.badge || "Flagship"}</span>
                  </div>

                  <h1 className="text-[clamp(2rem,3.4vw,3.25rem)] font-bold tracking-tight leading-[1.08] text-white">
                    {spotlight.title}
                  </h1>

                  <p className="text-neutral-300 text-base sm:text-lg leading-relaxed max-w-lg line-clamp-3">
                    {spotlight.description}
                  </p>

                  <div className="flex items-baseline gap-4 pt-1">
                    <span className="text-3xl font-bold text-white">
                      ₹{spotlight.price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-sm text-neutral-400">
                      {spotlight.stock} units ready
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => addToCart(spotlight, 1)}
                      className="h-12 px-6 bg-white hover:bg-neutral-200 text-[#09090b] font-semibold rounded-xl text-base flex items-center gap-2.5 transition cursor-pointer"
                    >
                      <ShoppingBag className="w-5 h-5" />
                      <span>Add to Bag</span>
                    </button>
                    <Link
                      href={`/products/${spotlight.id}`}
                      className="h-12 px-6 bg-transparent border border-neutral-700 hover:border-white text-white font-semibold rounded-xl text-base flex items-center gap-2 transition"
                    >
                      <span>Specifications</span>
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>

                <Link
                  href={`/products/${spotlight.id}`}
                  className="md:col-span-5 bg-white rounded-2xl p-6 h-64 sm:h-72 flex items-center justify-center"
                >
                  <img
                    src={spotlight.imageUrl}
                    alt={spotlight.title}
                    className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-105"
                  />
                </Link>
              </div>

              <div className="flex items-center justify-between pt-6 mt-6 border-t border-neutral-800">
                <div className="flex items-center gap-2">
                  {featuredProducts.map((fp, idx) => (
                    <button
                      key={fp.id}
                      onClick={() => setSpotlightIndex(idx)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === spotlightIndex ? "w-8 bg-white" : "w-2 bg-neutral-700"
                      }`}
                      aria-label={`View featured item ${idx + 1}`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSpotlightIndex(
                        (spotlightIndex - 1 + featuredProducts.length) % featuredProducts.length
                      )
                    }
                    className="w-9 h-9 rounded-full border border-neutral-700 hover:border-white flex items-center justify-center cursor-pointer transition"
                    aria-label="Previous"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSpotlightIndex((spotlightIndex + 1) % featuredProducts.length)
                    }
                    className="w-9 h-9 rounded-full border border-neutral-700 hover:border-white flex items-center justify-center cursor-pointer transition"
                    aria-label="Next"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right 4 Cols: 2 Curated Collection Tiles */}
            <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("audio");
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-[#f5f5f7] hover:bg-[#ececef] rounded-3xl p-7 text-left flex flex-col justify-between transition cursor-pointer group border border-neutral-200/70"
              >
                <div className="space-y-2">
                  <span className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
                    Collection · Audio
                  </span>
                  <h2 className="text-2xl font-bold text-[#09090b] tracking-tight">
                    Studio Acoustics &amp; ANC
                  </h2>
                  <p className="text-base text-neutral-600">
                    Sony WH-1000XM5, JBL Flip 6 &amp; wireless essentials.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-base font-semibold text-[#09090b] mt-5 group-hover:translate-x-1 transition-transform">
                  <span>Shop Audio</span>
                  <ArrowRight className="w-5 h-5" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("electronics");
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-[#f5f5f7] hover:bg-[#ececef] rounded-3xl p-7 text-left flex flex-col justify-between transition cursor-pointer group border border-neutral-200/70"
              >
                <div className="space-y-2">
                  <span className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
                    Collection · Computing
                  </span>
                  <h2 className="text-2xl font-bold text-[#09090b] tracking-tight">
                    Creator Laptops &amp; Displays
                  </h2>
                  <p className="text-base text-neutral-600">
                    MacBook Air M3, ROG Zephyrus OLED &amp; UltraWide monitors.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-base font-semibold text-[#09090b] mt-5 group-hover:translate-x-1 transition-transform">
                  <span>Shop Computing</span>
                  <ArrowRight className="w-5 h-5" />
                </span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 2. Shop by Category Quick Strip */}
      {categories.length > 0 && (
        <section className="max-w-[1600px] mx-auto px-6 lg:px-12 pt-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(active ? "all" : cat.slug)}
                  className={`p-5 rounded-2xl border text-left transition flex items-center gap-4 cursor-pointer ${
                    active
                      ? "bg-[#09090b] border-[#09090b] text-white"
                      : "bg-[#f5f5f7] border-transparent hover:border-neutral-300 text-[#09090b]"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      active ? "bg-white/10 text-white" : "bg-white text-[#09090b]"
                    }`}
                  >
                    {CATEGORY_ICONS[cat.slug] || <Cpu className="w-6 h-6" />}
                  </div>
                  <div className="min-w-0">
                    <span className="font-semibold text-base block truncate">{cat.name}</span>
                    <span className={`text-sm ${active ? "text-neutral-300" : "text-neutral-500"}`}>
                      {active ? "Selected" : "Browse"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. Catalog & Filters */}
      <div id="catalog" className="max-w-[1600px] mx-auto px-6 lg:px-12 pt-12 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#09090b] tracking-tight">
              All Electronics
            </h2>
            <p className="text-base text-neutral-500 mt-1">
              {products.length} products available for immediate dispatch
            </p>
          </div>
        </div>

        {/* Brand Filter Strip */}
        <div className="flex flex-wrap items-center gap-2">
          {BRANDS.map((brand) => {
            const active = selectedBrand === brand;
            return (
              <button
                key={brand}
                type="button"
                onClick={() => setSelectedBrand(brand)}
                className={`h-10 px-4 rounded-xl text-sm font-semibold transition cursor-pointer ${
                  active
                    ? "bg-[#09090b] text-white"
                    : "bg-white border border-neutral-200 text-neutral-600 hover:border-neutral-400 hover:text-[#09090b]"
                }`}
              >
                {brand === "all" ? "All Brands" : brand}
              </button>
            );
          })}
        </div>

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
          inStockOnly={inStockOnly}
          setInStockOnly={setInStockOnly}
          sort={sort}
          setSort={setSort}
          onReset={handleReset}
        />

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
              <div key={i} className="bg-white p-5 rounded-2xl border border-neutral-200 animate-pulse space-y-4">
                <div className="aspect-square bg-[#f5f5f7] rounded-xl" />
                <div className="h-5 bg-neutral-200 rounded w-3/4" />
                <div className="h-4 bg-neutral-100 rounded w-1/2" />
                <div className="h-12 bg-neutral-200 rounded-xl mt-4" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="bg-[#f5f5f7] p-16 text-center rounded-2xl space-y-4">
            <h3 className="text-xl font-bold text-[#09090b]">No matching products found</h3>
            <p className="text-base text-neutral-600 max-w-md mx-auto">
              Try clearing your filters or searching for another brand or category.
            </p>
            <button
              onClick={handleReset}
              className="h-12 px-6 bg-[#09090b] text-white text-base font-semibold rounded-xl cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(p) => setQuickViewProduct(p)}
                onToggleCompare={handleToggleCompare}
                isCompared={compareList.some((c) => c.id === product.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* 4. Editorial Store Guarantees */}
      <section className="max-w-[1600px] mx-auto px-6 lg:px-12 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-neutral-200 pt-10">
          <div className="space-y-2">
            <span className="text-sm font-semibold text-neutral-400">01 / LOGISTICS</span>
            <h3 className="text-lg font-bold text-[#09090b]">Express Insured Dispatch</h3>
            <p className="text-base text-neutral-600 leading-relaxed">
              Every order ships from our Bengaluru warehouse within 24 hours with full transit coverage.
            </p>
          </div>
          <div className="space-y-2">
            <span className="text-sm font-semibold text-neutral-400">02 / AUTHENTICITY</span>
            <h3 className="text-lg font-bold text-[#09090b]">Official Brand Warranty</h3>
            <p className="text-base text-neutral-600 leading-relaxed">
              Factory-sealed units with verifiable serial numbers and GST tax invoice included.
            </p>
          </div>
          <div className="space-y-2">
            <span className="text-sm font-semibold text-neutral-400">03 / SUPPORT</span>
            <h3 className="text-lg font-bold text-[#09090b]">7-Day Replacement</h3>
            <p className="text-base text-neutral-600 leading-relaxed">
              Instant pickup and replacement on dead-on-arrival hardware or manufacturing defects.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Recently Viewed Shelf */}
      {recentlyViewed.length > 0 && (
        <section className="max-w-[1600px] mx-auto px-6 lg:px-12 pt-14 space-y-6">
          <div className="flex items-center justify-between border-t border-neutral-200 pt-10">
            <h2 className="text-xl sm:text-2xl font-bold text-[#09090b] tracking-tight">
              Recently Viewed
            </h2>
            <button
              type="button"
              onClick={() => {
                localStorage.removeItem("pranav_recent");
                setRecentlyViewed([]);
              }}
              className="text-sm font-medium text-neutral-500 hover:text-[#09090b] cursor-pointer"
            >
              Clear history
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {recentlyViewed.map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.id}`}
                className="group bg-white rounded-2xl border border-neutral-200 hover:border-neutral-400 p-4 flex items-center gap-4 transition"
              >
                <div className="w-16 h-16 rounded-xl bg-[#f5f5f7] p-2 flex-shrink-0 flex items-center justify-center">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#09090b] line-clamp-1 group-hover:underline">
                    {item.title}
                  </p>
                  <p className="text-base font-bold text-[#09090b] mt-0.5">
                    ₹{item.price.toLocaleString("en-IN")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Floating Compare Bar */}
      {compareList.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-[#09090b] text-white px-6 py-4 rounded-2xl shadow-2xl border border-neutral-800 flex items-center gap-5">
          <div className="flex items-center gap-2.5 text-sm sm:text-base font-semibold">
            <GitCompare className="w-5 h-5" />
            <span>{compareList.length} / 3 Selected</span>
          </div>
          <button
            onClick={() => setCompareModalOpen(true)}
            className="h-10 px-5 bg-white text-[#09090b] hover:bg-neutral-200 font-bold rounded-xl text-sm transition cursor-pointer"
          >
            Compare Specs
          </button>
          <button
            onClick={() => setCompareList([])}
            className="text-sm font-medium text-neutral-400 hover:text-white cursor-pointer"
          >
            Clear
          </button>
        </div>
      )}

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      <CompareModal
        products={compareList}
        isOpen={compareModalOpen}
        onClose={() => setCompareModalOpen(false)}
        onRemove={(id) => setCompareList((prev) => prev.filter((p) => p.id !== id))}
      />
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-12" />}>
      <StorefrontContent />
    </Suspense>
  );
}
