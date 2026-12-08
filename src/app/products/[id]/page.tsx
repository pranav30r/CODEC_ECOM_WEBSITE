"use client";

import React, { useEffect, useState, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useToast } from "@/context/ToastContext";
import ProductCard from "@/components/ProductCard";
import {
  Star,
  ShoppingBag,
  Zap,
  MapPin,
  Truck,
  ShieldCheck,
  ChevronRight,
  Check,
  Heart,
  Share2,
  CheckCircle2,
  MessageSquarePlus,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState("560103");
  const [pincodeChecked, setPincodeChecked] = useState(true);
  const [added, setAdded] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const [activeTab, setActiveTab] = useState<"overview" | "specs" | "reviews">("overview");

  const [reviewRating, setReviewRating] = useState(5);
  const [reviewName, setReviewName] = useState("");
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/products/${resolvedParams.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (!data.error) {
          setProduct(data);
          try {
            const existing = JSON.parse(localStorage.getItem("pranav_recent") || "[]");
            const filtered = existing.filter((p: any) => p.id !== data.id);
            const next = [
              {
                id: data.id,
                title: data.title,
                brand: data.brand,
                price: data.price,
                imageUrl: data.imageUrl,
                stock: data.stock,
                rating: data.rating,
              },
              ...filtered,
            ].slice(0, 5);
            localStorage.setItem("pranav_recent", JSON.stringify(next));
          } catch {}
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [resolvedParams.id]);

  if (loading) {
    return (
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-12 animate-pulse space-y-6">
        <div className="h-5 w-48 bg-neutral-200 rounded-lg" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="aspect-square bg-[#f5f5f7] rounded-2xl" />
          <div className="space-y-6">
            <div className="h-10 bg-neutral-200 rounded-lg w-3/4" />
            <div className="h-12 bg-neutral-200 rounded-lg w-1/3" />
            <div className="h-32 bg-[#f5f5f7] rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-md mx-auto text-center py-24 space-y-4">
        <h2 className="text-xl font-bold text-[#111111]">Product Not Found</h2>
        <p className="text-base text-neutral-500">
          The product you are looking for may have been removed or is unavailable.
        </p>
        <Link
          href="/"
          className="inline-flex items-center h-12 px-6 bg-[#111111] text-white text-base font-semibold rounded-xl"
        >
          Return to Storefront
        </Link>
      </div>
    );
  }

  const mrp = Math.round(product.price * 1.25);
  const discountPercent = Math.round(((mrp - product.price) / mrp) * 100);
  const wishlisted = isInWishlist(product.id);

  let highlights: string[] = [];
  let specsObj: Record<string, string> = {};
  try {
    highlights = JSON.parse(product.highlights || "[]");
  } catch {
    highlights = [];
  }
  try {
    specsObj = JSON.parse(product.specs || "{}");
  } catch {
    specsObj = {};
  }

  const reviews: any[] = product.reviews || [];
  const related: any[] = product.related || [];

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    router.push("/checkout");
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast("Product link copied to clipboard", "info");
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewTitle.trim() || !reviewComment.trim()) return;
    setSubmittingReview(true);
    try {
      const res = await fetch(`/api/products/${product.id}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating: reviewRating,
          authorName: reviewName,
          title: reviewTitle,
          comment: reviewComment,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit review");

      setProduct((prev: any) => ({
        ...prev,
        rating: data.updatedRating,
        reviews: [data.review, ...(prev.reviews || [])],
      }));
      setReviewName("");
      setReviewTitle("");
      setReviewComment("");
      setReviewRating(5);
      showToast("Review published", "success");
    } catch (err: any) {
      showToast(err.message || "Could not submit review", "error");
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-10 space-y-14">
      {/* Breadcrumb */}
      <nav className="text-sm text-neutral-500 flex flex-wrap items-center gap-2">
        <Link href="/" className="hover:text-[#111111] font-medium">
          Store
        </Link>
        <ChevronRight className="w-5 h-5 text-neutral-400" />
        <span>{product.category?.name || "Hardware"}</span>
        <ChevronRight className="w-5 h-5 text-neutral-400" />
        <span className="text-[#111111] font-semibold truncate max-w-sm">{product.title}</span>
      </nav>

      {/* Main Split Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Left: Studio Image Frame */}
        <div className="md:col-span-6 bg-[#f5f5f7] rounded-2xl p-8 sm:p-14 flex flex-col items-center justify-center relative overflow-hidden">
          {product.badge && (
            <span className="absolute top-6 left-6 bg-white text-[#111111] text-sm font-semibold px-3.5 py-1.5 rounded-lg border border-neutral-200">
              {product.badge}
            </span>
          )}

          <button
            type="button"
            onClick={() => setZoomed(!zoomed)}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white border border-neutral-200 text-neutral-700 hover:border-[#111111] flex items-center justify-center cursor-pointer transition"
            title={zoomed ? "Zoom out" : "Zoom in"}
            aria-label="Toggle image zoom"
          >
            {zoomed ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
          </button>

          <div
            onClick={() => setZoomed(!zoomed)}
            className="relative aspect-square w-full max-w-lg flex items-center justify-center cursor-zoom-in"
          >
            <img
              src={product.imageUrl}
              alt={product.title}
              className={`max-h-full max-w-full object-contain transition-transform duration-300 ${
                zoomed ? "scale-125" : "scale-100"
              }`}
            />
          </div>
        </div>

        {/* Right: Product Info & Purchase */}
        <div className="md:col-span-6 space-y-7">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-sm">
                <span className="font-semibold uppercase tracking-wider text-neutral-500">
                  {product.brand || "Pranav Tech"}
                </span>
                <span className="text-neutral-300">·</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#111111]">
                  <Star className="w-[18px] h-[18px] fill-[#111111] stroke-[#111111]" />
                  <span>{product.rating.toFixed(1)}</span>
                </span>
                <span className="text-neutral-500">
                  ({reviews.length} {reviews.length === 1 ? "review" : "reviews"})
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`h-11 px-4 rounded-xl border font-semibold text-sm flex items-center gap-2 transition cursor-pointer ${
                    wishlisted
                      ? "bg-[#f5f5f7] border-[#111111] text-[#111111]"
                      : "bg-white border-neutral-200 text-neutral-700 hover:border-[#111111]"
                  }`}
                >
                  <Heart className={`w-5 h-5 ${wishlisted ? "fill-rose-600 text-rose-600" : ""}`} />
                  <span>{wishlisted ? "Saved" : "Save"}</span>
                </button>
                <button
                  onClick={handleShare}
                  className="h-11 w-11 rounded-xl border border-neutral-200 bg-white text-neutral-700 hover:border-[#111111] flex items-center justify-center transition cursor-pointer"
                  title="Copy link"
                  aria-label="Share product"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#111111] tracking-tight leading-tight">
              {product.title}
            </h1>

            <div className="pt-2 flex items-baseline gap-4">
              <span className="text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              <span className="text-lg text-neutral-400 line-through">
                ₹{mrp.toLocaleString("en-IN")}
              </span>
              <span className="text-sm font-semibold text-emerald-700">
                Save {discountPercent}%
              </span>
            </div>
          </div>

          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed border-t border-neutral-200 pt-5">
            {product.description}
          </p>

          {/* Quantity */}
          <div className="flex flex-wrap items-center gap-5 pt-1">
            <span className="text-sm font-semibold text-neutral-600 uppercase tracking-wider">
              Quantity
            </span>
            <div className="flex items-center border border-neutral-300 rounded-xl overflow-hidden bg-white h-12">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="h-full px-4 hover:bg-[#f5f5f7] text-[#111111] font-bold transition cursor-pointer text-base"
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="px-5 text-base font-bold text-[#111111]">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                className="h-full px-4 hover:bg-[#f5f5f7] text-[#111111] font-bold transition cursor-pointer text-base"
                disabled={quantity >= product.stock}
              >
                +
              </button>
            </div>
            <span className="text-sm text-neutral-500">
              {product.stock > 0 ? `${product.stock} in stock` : "Currently unavailable"}
            </span>
          </div>

          {/* Primary CTAs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className={`h-13 sm:h-14 px-6 rounded-xl font-semibold text-base flex items-center justify-center gap-2.5 transition cursor-pointer ${
                added
                  ? "bg-emerald-700 text-white"
                  : "bg-[#111111] hover:bg-neutral-800 text-white"
              } disabled:opacity-40`}
            >
              {added ? (
                <>
                  <Check className="w-5 h-5" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5" />
                  <span>Add to Bag</span>
                </>
              )}
            </button>

            <button
              onClick={handleBuyNow}
              disabled={product.stock <= 0}
              className="h-13 sm:h-14 px-6 bg-white border border-[#111111] hover:bg-[#f5f5f7] text-[#111111] font-semibold text-base rounded-xl flex items-center justify-center gap-2.5 transition disabled:opacity-40 cursor-pointer"
            >
              <Zap className="w-5 h-5" />
              <span>Buy Now</span>
            </button>
          </div>

          {/* Pincode & Delivery */}
          <div className="pt-6 border-t border-neutral-200 space-y-3">
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-sm font-semibold text-neutral-600">Delivery Pincode</span>
              <div className="flex items-center border border-neutral-300 rounded-xl overflow-hidden bg-white h-12">
                <MapPin className="w-5 h-5 text-neutral-400 ml-3.5" />
                <input
                  type="text"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-28 px-3 text-base font-semibold focus:outline-none"
                />
                <button
                  onClick={() => setPincodeChecked(true)}
                  className="h-full px-5 text-[#111111] font-semibold hover:bg-[#f5f5f7] text-sm border-l border-neutral-200 transition cursor-pointer"
                >
                  Check
                </button>
              </div>
            </div>
            {pincodeChecked && (
              <p className="text-neutral-700 font-medium text-sm sm:text-base flex items-center gap-2">
                <Truck className="w-5 h-5 text-neutral-700" />
                <span>Free express delivery available for {pincode} (1–2 business days)</span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Tabs: Highlights / Specs / Reviews */}
      <section className="border-t border-neutral-200 pt-8">
        <div className="flex flex-wrap border-b border-neutral-200 gap-2">
          <button
            onClick={() => setActiveTab("overview")}
            className={`py-4 px-5 text-base font-semibold border-b-2 transition cursor-pointer ${
              activeTab === "overview"
                ? "border-[#111111] text-[#111111]"
                : "border-transparent text-neutral-500 hover:text-[#111111]"
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab("specs")}
            className={`py-4 px-5 text-base font-semibold border-b-2 transition cursor-pointer ${
              activeTab === "specs"
                ? "border-[#111111] text-[#111111]"
                : "border-transparent text-neutral-500 hover:text-[#111111]"
            }`}
          >
            Technical Specifications
          </button>
          <button
            onClick={() => setActiveTab("reviews")}
            className={`py-4 px-5 text-base font-semibold border-b-2 transition cursor-pointer ${
              activeTab === "reviews"
                ? "border-[#111111] text-[#111111]"
                : "border-transparent text-neutral-500 hover:text-[#111111]"
            }`}
          >
            Reviews ({reviews.length})
          </button>
        </div>

        <div className="py-8">
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#111111]">Highlights</h3>
                {highlights.length > 0 ? (
                  <ul className="space-y-3">
                    {highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-base text-neutral-700">
                        <CheckCircle2 className="w-5 h-5 text-[#111111] flex-shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-base text-neutral-600 leading-relaxed">{product.description}</p>
                )}
              </div>
              <div className="bg-[#f5f5f7] rounded-2xl p-7 space-y-3 h-fit">
                <h4 className="font-bold text-lg text-[#111111] flex items-center gap-2">
                  <ShieldCheck className="w-6 h-6" />
                  <span>Authorized Warranty &amp; Support</span>
                </h4>
                <p className="text-base text-neutral-600 leading-relaxed">
                  Ships sealed with GST invoice, verified serial number, and 7-day replacement coverage.
                </p>
              </div>
            </div>
          )}

          {activeTab === "specs" && (
            <div className="max-w-3xl">
              {Object.keys(specsObj).length > 0 ? (
                <div className="divide-y divide-neutral-200 border border-neutral-200 rounded-2xl overflow-hidden">
                  {Object.entries(specsObj).map(([k, v]) => (
                    <div key={k} className="grid grid-cols-1 sm:grid-cols-3 p-4 bg-white">
                      <span className="font-semibold text-neutral-500 text-base">
                        {k.replace(/_/g, " ")}
                      </span>
                      <span className="sm:col-span-2 text-[#111111] font-medium text-base">
                        {v}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-base text-neutral-500">Standard manufacturer specifications apply.</p>
              )}
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-5">
                {reviews.length === 0 ? (
                  <p className="text-base text-neutral-500 py-4">
                    No customer reviews yet. Share your experience below.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="p-6 rounded-2xl border border-neutral-200 bg-white space-y-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-[18px] h-[18px] ${
                                  star <= rev.rating
                                    ? "fill-[#111111] stroke-[#111111]"
                                    : "text-neutral-300"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-neutral-400">
                            {new Date(rev.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <h4 className="font-bold text-[#111111] text-base">{rev.title}</h4>
                        <p className="text-base text-neutral-600 leading-relaxed">{rev.comment}</p>
                        <div className="text-sm font-medium text-neutral-500 pt-1">
                          {rev.authorName}
                          {rev.verifiedPurchase && (
                            <span className="text-neutral-700 ml-2">· Verified Buyer</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <form
                onSubmit={handleSubmitReview}
                className="lg:col-span-5 bg-[#f5f5f7] p-6 sm:p-8 rounded-2xl space-y-4 h-fit"
              >
                <h4 className="font-bold text-lg text-[#111111] flex items-center gap-2">
                  <MessageSquarePlus className="w-5 h-5" />
                  <span>Write a Review</span>
                </h4>

                <div>
                  <label className="text-sm font-semibold text-neutral-700 block mb-2">Rating</label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        className="p-1 cursor-pointer"
                        aria-label={`Rate ${star} stars`}
                      >
                        <Star
                          className={`w-7 h-7 transition ${
                            star <= reviewRating
                              ? "fill-[#111111] stroke-[#111111]"
                              : "text-neutral-300 hover:text-neutral-500"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-neutral-700 block mb-1">Name</label>
                  <input
                    type="text"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="Your name"
                    className="w-full h-12 px-4 rounded-xl border border-neutral-200 bg-white text-base focus:outline-none focus:border-[#111111]"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-neutral-700 block mb-1">Title</label>
                  <input
                    type="text"
                    required
                    value={reviewTitle}
                    onChange={(e) => setReviewTitle(e.target.value)}
                    placeholder="Headline for your review"
                    className="w-full h-12 px-4 rounded-xl border border-neutral-200 bg-white text-base focus:outline-none focus:border-[#111111]"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-neutral-700 block mb-1">Review</label>
                  <textarea
                    required
                    rows={3}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="How does it perform day to day?"
                    className="w-full p-4 rounded-xl border border-neutral-200 bg-white text-base focus:outline-none focus:border-[#111111]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submittingReview}
                  className="w-full h-12 bg-[#111111] hover:bg-neutral-800 text-white font-semibold rounded-xl text-base transition cursor-pointer disabled:opacity-50"
                >
                  {submittingReview ? "Publishing..." : "Publish Review"}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="space-y-6 border-t border-neutral-200 pt-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
            More in {product.category?.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
