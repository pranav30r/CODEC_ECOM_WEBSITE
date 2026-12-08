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

  // Interactive Tabs: overview | specs | reviews
  const [activeTab, setActiveTab] = useState<"overview" | "specs" | "reviews">("overview");

  // Review Form State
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
        <p className="text-base text-slate-500">
          The product you are looking for may have been removed or is unavailable.
        </p>
        <Link
          href="/"
          className="inline-flex items-center h-12 px-6 bg-indigo-600 text-white text-base font-bold rounded-2xl shadow-md"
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
    showToast("Product link copied to clipboard!", "info");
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
      showToast("Thank you! Your review has been published.", "success");
    } catch (err: any) {
      showToast(err.message || "Could not submit review", "error");
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-10 space-y-12">
      {/* Breadcrumb */}
      <div className="text-sm text-slate-500 flex flex-wrap items-center gap-2">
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
        <div className="md:col-span-6 bg-white rounded-3xl border border-slate-200/90 p-8 sm:p-12 shadow-sm flex flex-col items-center justify-center relative">
          {product.badge && (
            <span className="absolute top-6 left-6 bg-indigo-600 text-white text-sm font-bold px-4 py-1.5 rounded-xl shadow-sm">
              {product.badge}
            </span>
          )}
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
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-sm">
                <span className="font-bold text-indigo-700 bg-indigo-50 px-3.5 py-1 rounded-full border border-indigo-200">
                  {product.brand || "Pranav Tech"}
                </span>
                <span className="inline-flex items-center gap-1.5 font-bold text-amber-950 bg-amber-50 px-3.5 py-1 rounded-full border border-amber-200/80">
                  <Star className="w-[18px] h-[18px] fill-amber-400 stroke-amber-400" />
                  <span>{product.rating.toFixed(1)}</span>
                </span>
                <span className="text-slate-500 font-medium">
                  ({reviews.length} {reviews.length === 1 ? "Review" : "Reviews"})
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`h-11 px-4 rounded-2xl border font-semibold text-sm flex items-center gap-2 transition cursor-pointer ${
                    wishlisted
                      ? "bg-rose-50 border-rose-200 text-rose-600"
                      : "bg-white border-slate-200 text-slate-600 hover:border-rose-200 hover:text-rose-500"
                  }`}
                >
                  <Heart className={`w-5 h-5 ${wishlisted ? "fill-rose-500" : ""}`} />
                  <span>{wishlisted ? "Saved" : "Save"}</span>
                </button>
                <button
                  onClick={handleShare}
                  className="h-11 w-11 rounded-2xl border border-slate-200 bg-white text-slate-600 hover:text-indigo-600 flex items-center justify-center transition cursor-pointer"
                  title="Copy link"
                  aria-label="Share product"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {product.title}
            </h1>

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

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed border-t border-slate-100 pt-5">
            {product.description}
          </p>

          {/* Quantity Selector */}
          <div className="flex flex-wrap items-center gap-5 pt-2">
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

          {/* Action CTAs */}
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
            <div className="flex flex-wrap items-center gap-4">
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
                <span>Express Free Doorstep Delivery Available for {pincode}</span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Tabs: Highlights / Technical Specs / Customer Reviews */}
      <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="flex flex-wrap border-b border-slate-200 bg-slate-50/70 px-6 sm:px-8">
          <button
            onClick={() => setActiveTab("overview")}
            className={`py-5 px-6 text-sm sm:text-base font-bold border-b-2 transition cursor-pointer ${
              activeTab === "overview"
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Highlights & Overview
          </button>
          <button
            onClick={() => setActiveTab("specs")}
            className={`py-5 px-6 text-sm sm:text-base font-bold border-b-2 transition cursor-pointer ${
              activeTab === "specs"
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Technical Specifications
          </button>
          <button
            onClick={() => setActiveTab("reviews")}
            className={`py-5 px-6 text-sm sm:text-base font-bold border-b-2 transition cursor-pointer ${
              activeTab === "reviews"
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            Customer Reviews ({reviews.length})
          </button>
        </div>

        <div className="p-8 sm:p-10">
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900">Key Hardware Highlights</h3>
                {highlights.length > 0 ? (
                  <ul className="space-y-3">
                    {highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-base text-slate-700">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-base text-slate-600 leading-relaxed">{product.description}</p>
                )}
              </div>
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4">
                <h4 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-indigo-600" />
                  <span>Pranav Tech Buyer Protection</span>
                </h4>
                <p className="text-base text-slate-600 leading-relaxed">
                  Every device ships sealed from our Bengaluru fulfillment center with GST invoice, serial number verification, and 7-day replacement guarantee.
                </p>
              </div>
            </div>
          )}

          {activeTab === "specs" && (
            <div className="max-w-3xl">
              <h3 className="text-xl font-bold text-slate-900 mb-5">Technical Specifications</h3>
              {Object.keys(specsObj).length > 0 ? (
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
                  {Object.entries(specsObj).map(([k, v]) => (
                    <div key={k} className="grid grid-cols-1 sm:grid-cols-3 p-4 bg-white">
                      <span className="font-bold text-slate-600 text-sm sm:text-base">
                        {k.replace(/_/g, " ")}
                      </span>
                      <span className="sm:col-span-2 text-slate-900 font-medium text-base">
                        {v}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-base text-slate-500">Standard manufacturer specifications apply.</p>
              )}
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Left: Existing Reviews */}
              <div className="lg:col-span-7 space-y-5">
                <h3 className="text-xl font-bold text-slate-900">
                  Verified Reviews ({reviews.length})
                </h3>
                {reviews.length === 0 ? (
                  <p className="text-base text-slate-500 py-6">
                    No reviews yet. Be the first to review this product!
                  </p>
                ) : (
                  <div className="space-y-4">
                    {reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="p-6 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-[18px] h-[18px] ${
                                  star <= rev.rating
                                    ? "fill-amber-400 stroke-amber-400"
                                    : "text-slate-300"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-slate-400">
                            {new Date(rev.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <h4 className="font-bold text-slate-900 text-base">{rev.title}</h4>
                        <p className="text-base text-slate-600 leading-relaxed">{rev.comment}</p>
                        <div className="text-sm font-semibold text-slate-500 pt-1">
                          {rev.authorName}
                          {rev.verifiedPurchase && (
                            <span className="text-emerald-600 ml-2">• Verified Buyer</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right: Write Review Form */}
              <form
                onSubmit={handleSubmitReview}
                className="lg:col-span-5 bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-4 h-fit"
              >
                <h4 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                  <MessageSquarePlus className="w-5 h-5 text-indigo-600" />
                  <span>Write a Review</span>
                </h4>

                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-2">Your Rating</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        className="p-1.5 cursor-pointer"
                        aria-label={`Rate ${star} stars`}
                      >
                        <Star
                          className={`w-7 h-7 transition ${
                            star <= reviewRating
                              ? "fill-amber-400 stroke-amber-400 scale-110"
                              : "text-slate-300 hover:text-amber-300"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-1">Your Name</label>
                  <input
                    type="text"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="e.g., Pranav R."
                    className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-white text-base focus:outline-none focus:border-indigo-600"
                  />
                </div>

                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-1">Review Title</label>
                  <input
                    type="text"
                    required
                    value={reviewTitle}
                    onChange={(e) => setReviewTitle(e.target.value)}
                    placeholder="Summarize your experience"
                    className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-white text-base focus:outline-none focus:border-indigo-600"
                  />
                </div>

                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-1">Review Details</label>
                  <textarea
                    required
                    rows={3}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share performance, build quality, or battery feedback..."
                    className="w-full p-4 rounded-xl border border-slate-200 bg-white text-base focus:outline-none focus:border-indigo-600"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submittingReview}
                  className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl text-base transition cursor-pointer disabled:opacity-50"
                >
                  {submittingReview ? "Publishing..." : "Submit Review"}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Similar in {product.category?.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
