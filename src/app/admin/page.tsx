"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import {
  Store,
  Package,
  TrendingUp,
  AlertTriangle,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  ShoppingBag,
  RefreshCw,
  Zap,
  Search,
} from "lucide-react";

export default function AdminPage() {
  const { user, loading: authLoading } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [inventoryQuery, setInventoryQuery] = useState("");

  const [activeTab, setActiveTab] = useState<"inventory" | "orders">("inventory");

  // Add Product Modal
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newStock, setNewStock] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [newImage, setNewImage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  // Quick Inline Edit
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState<string>("");
  const [editStock, setEditStock] = useState<string>("");

  const loadData = async () => {
    setLoading(true);
    try {
      const [statsRes, prodRes, catRes, ordersRes] = await Promise.all([
        fetch("/api/admin/stats"),
        fetch("/api/products"),
        fetch("/api/categories"),
        fetch("/api/orders"),
      ]);

      if (statsRes.ok) setStats(await statsRes.json());
      if (prodRes.ok) setProducts(await prodRes.json());
      if (catRes.ok) {
        const catData = await catRes.json();
        setCategories(catData);
        if (catData.length && !newCategory) setNewCategory(catData[0].id);
      }
      if (ordersRes.ok) setOrders(await ordersRes.json());
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading && user?.role === "ADMIN") {
      loadData();
    } else {
      setLoading(false);
    }
  }, [user, authLoading]);

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError("");

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          description: newDesc,
          price: parseFloat(newPrice),
          stock: parseInt(newStock, 10),
          categoryId: newCategory || categories[0]?.id,
          imageUrl:
            newImage.trim() ||
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create product");

      setIsAddOpen(false);
      setNewTitle("");
      setNewDesc("");
      setNewPrice("");
      setNewStock("");
      setNewImage("");
      loadData();
    } catch (err: any) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProduct = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to remove "${title}"?`)) return;

    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
        loadData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleStartEdit = (product: any) => {
    setEditingId(product.id);
    setEditPrice(product.price.toString());
    setEditStock(product.stock.toString());
  };

  const handleSaveEdit = async (id: string) => {
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          price: parseFloat(editPrice),
          stock: parseInt(editStock, 10),
        }),
      });
      if (res.ok) {
        setEditingId(null);
        loadData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleOrderStatusUpdate = async (orderId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        loadData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-12 animate-pulse space-y-6">
        <div className="h-10 w-64 bg-slate-200 rounded-2xl" />
        <div className="grid grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 bg-slate-200 rounded-3xl" />
          ))}
        </div>
      </div>
    );
  }

  if (user?.role !== "ADMIN") {
    return (
      <div className="max-w-md mx-auto text-center py-24 px-6 space-y-4">
        <div className="w-16 h-16 bg-indigo-50 text-indigo-700 rounded-3xl flex items-center justify-center mx-auto">
          <Store className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Admin Authentication Required</h2>
        <p className="text-base text-slate-500">
          Sign in with administrator credentials (<code className="text-indigo-600 font-bold">admin@codec.com</code>) to manage store inventory.
        </p>
        <Link
          href="/login"
          className="inline-block h-12 px-6 bg-indigo-600 text-white font-bold rounded-2xl text-base shadow-md"
        >
          Go to Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-10 space-y-8">
      {/* Admin Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center flex-shrink-0">
            <Store className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Pranav Tech • Operations & Inventory Hub
            </h1>
            <p className="text-sm sm:text-base text-slate-500 mt-0.5">
              Admin dashboard for managing catalog listings, warehouse inventory, and orders
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAddOpen(true)}
            className="h-12 px-6 bg-[#111111] hover:bg-neutral-800 text-white text-sm sm:text-base font-semibold rounded-xl flex items-center gap-2 transition cursor-pointer"
          >
            <Plus className="w-5 h-5" />
            <span>Add New Product</span>
          </button>
          <button
            onClick={loadData}
            className="h-12 w-12 border border-neutral-300 rounded-xl text-neutral-700 hover:bg-[#f5f5f7] flex items-center justify-center transition cursor-pointer"
            title="Refresh"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-2">
          <span className="text-sm font-semibold text-neutral-500 uppercase tracking-wider block">
            Total Revenue
          </span>
          <span className="text-2xl sm:text-3xl font-bold text-[#111111] block">
            ₹{stats?.totalRevenue?.toLocaleString("en-IN") || "0"}
          </span>
          <p className="text-sm text-emerald-700 font-medium">Processed Online Sales</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-2">
          <span className="text-sm font-semibold text-neutral-500 uppercase tracking-wider block">
            Active Catalog Items
          </span>
          <span className="text-2xl sm:text-3xl font-bold text-[#111111] block">{stats?.productCount || 0}</span>
          <p className="text-sm text-neutral-500">{categories.length} Categories Live</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-2">
          <span className="text-sm font-semibold text-neutral-500 uppercase tracking-wider block">
            Customer Orders
          </span>
          <span className="text-2xl sm:text-3xl font-bold text-[#111111] block">{stats?.orderCount || 0}</span>
          <p className="text-sm text-neutral-500">Fulfilled &amp; Active</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-2">
          <span className="text-sm font-semibold text-neutral-500 uppercase tracking-wider block">
            Low Stock Alerts
          </span>
          <span className="text-2xl sm:text-3xl font-bold text-amber-700 block">
            {stats?.lowStockProducts?.length || 0}
          </span>
          <p className="text-sm text-amber-700 font-medium">&le; 15 units remaining</p>
        </div>
      </div>

      {/* Tabs & Inventory Search */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-1">
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab("inventory")}
            className={`pb-3 px-4 text-sm sm:text-base font-semibold border-b-2 transition cursor-pointer ${
              activeTab === "inventory"
                ? "border-[#111111] text-[#111111]"
                : "border-transparent text-neutral-500 hover:text-[#111111]"
            }`}
          >
            Catalog Inventory ({products.length})
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`pb-3 px-4 text-sm sm:text-base font-semibold border-b-2 transition cursor-pointer ${
              activeTab === "orders"
                ? "border-[#111111] text-[#111111]"
                : "border-transparent text-neutral-500 hover:text-[#111111]"
            }`}
          >
            Order Fulfillment ({orders.length})
          </button>
        </div>

        {activeTab === "inventory" && (
          <div className="relative w-full sm:w-72 mb-2">
            <Search className="w-5 h-5 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={inventoryQuery}
              onChange={(e) => setInventoryQuery(e.target.value)}
              placeholder="Search inventory..."
              className="w-full h-11 pl-11 pr-4 bg-[#f5f5f7] border border-transparent focus:border-neutral-400 focus:bg-white rounded-xl text-sm sm:text-base focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* Table 1: Inventory */}
      {activeTab === "inventory" && (
        <div className="bg-white rounded-2xl border border-neutral-200 overflow-x-auto">
          <table className="w-full text-left text-sm sm:text-base">
            <thead className="bg-[#f5f5f7] text-neutral-600 font-semibold uppercase tracking-wider text-sm border-b border-neutral-200">
              <tr>
                <th className="py-4 px-6">Product</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">Price</th>
                <th className="py-4 px-6">Stock Units</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {products
                .filter(
                  (p) =>
                    !inventoryQuery.trim() ||
                    p.title.toLowerCase().includes(inventoryQuery.toLowerCase()) ||
                    (p.category?.name || "").toLowerCase().includes(inventoryQuery.toLowerCase())
                )
                .map((item) => {
                const isEditing = editingId === item.id;

                return (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-4">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-14 h-14 object-contain p-1.5 border border-slate-200 rounded-xl bg-slate-50 flex-shrink-0"
                        />
                        <span className="font-bold text-slate-900 truncate max-w-sm block">
                          {item.title}
                        </span>
                      </div>
                    </td>

                    <td className="py-4 px-6 text-slate-600 font-medium">
                      {item.category?.name || "General"}
                    </td>

                    <td className="py-4 px-6">
                      {isEditing ? (
                        <input
                          type="number"
                          value={editPrice}
                          onChange={(e) => setEditPrice(e.target.value)}
                          className="w-28 h-10 px-3 border border-indigo-600 rounded-xl text-sm font-bold"
                        />
                      ) : (
                        <span className="font-extrabold text-slate-900">
                          ₹{item.price.toLocaleString("en-IN")}
                        </span>
                      )}
                    </td>

                    <td className="py-4 px-6">
                      {isEditing ? (
                        <input
                          type="number"
                          value={editStock}
                          onChange={(e) => setEditStock(e.target.value)}
                          className="w-24 h-10 px-3 border border-indigo-600 rounded-xl text-sm font-bold"
                        />
                      ) : (
                        <span className="font-bold text-slate-800">{item.stock}</span>
                      )}
                    </td>

                    <td className="py-4 px-6">
                      {item.stock <= 0 ? (
                        <span className="bg-red-50 text-red-600 text-sm font-bold px-3 py-1 rounded-full border border-red-200">
                          Out of Stock
                        </span>
                      ) : item.stock <= 15 ? (
                        <span className="bg-amber-50 text-amber-700 text-sm font-bold px-3 py-1 rounded-full border border-amber-200">
                          Low ({item.stock})
                        </span>
                      ) : (
                        <span className="bg-emerald-50 text-emerald-700 text-sm font-bold px-3 py-1 rounded-full border border-emerald-200">
                          In Stock
                        </span>
                      )}
                    </td>

                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {isEditing ? (
                          <>
                            <button
                              onClick={() => handleSaveEdit(item.id)}
                              className="h-10 px-3.5 text-emerald-700 hover:bg-emerald-50 rounded-xl border border-emerald-200 flex items-center gap-1.5 cursor-pointer font-bold text-sm"
                              title="Save"
                            >
                              <Check className="w-[18px] h-[18px]" />
                              <span>Save</span>
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="h-10 px-3 text-slate-400 hover:bg-slate-100 rounded-xl cursor-pointer"
                              title="Cancel"
                            >
                              <X className="w-[18px] h-[18px]" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => handleStartEdit(item)}
                              className="h-10 px-3.5 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition flex items-center gap-1.5 cursor-pointer font-semibold text-sm"
                              title="Edit Price & Stock"
                            >
                              <Edit2 className="w-[18px] h-[18px]" />
                              <span>Edit</span>
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(item.id, item.title)}
                              className="h-10 px-3.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition flex items-center gap-1.5 cursor-pointer font-semibold text-sm"
                              title="Delete"
                            >
                              <Trash2 className="w-[18px] h-[18px]" />
                              <span>Delete</span>
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Table 2: Orders */}
      {activeTab === "orders" && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left text-sm sm:text-base">
            <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider text-sm border-b border-slate-200">
              <tr>
                <th className="py-4 px-6">Order ID</th>
                <th className="py-4 px-6">Customer</th>
                <th className="py-4 px-6">Delivery Address</th>
                <th className="py-4 px-6">Total Amount</th>
                <th className="py-4 px-6">Status Update</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((ord) => (
                <tr key={ord.id} className="hover:bg-slate-50/80 transition">
                  <td className="py-4 px-6 font-mono font-bold text-slate-900">
                    OD{ord.id.slice(0, 10).toUpperCase()}
                  </td>
                  <td className="py-4 px-6">
                    <div className="font-bold text-slate-900">{ord.customerName}</div>
                    <div className="text-sm text-slate-400">{ord.customerEmail}</div>
                  </td>
                  <td className="py-4 px-6 max-w-sm truncate">{ord.shippingAddress}</td>
                  <td className="py-4 px-6 font-black text-slate-900">
                    ₹{ord.totalAmount.toLocaleString("en-IN")}
                  </td>
                  <td className="py-4 px-6">
                    <select
                      value={ord.status}
                      onChange={(e) => handleOrderStatusUpdate(ord.id, e.target.value)}
                      className="h-10 px-3 border border-slate-300 rounded-xl text-sm font-semibold focus:outline-none focus:border-indigo-600 bg-white cursor-pointer"
                    >
                      <option value="PAID">PAID / CONFIRMED</option>
                      <option value="SHIPPED">SHIPPED</option>
                      <option value="DELIVERED">DELIVERED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal: List New Product */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-xl w-full p-8 shadow-2xl space-y-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">Add New Product to Pranav Tech</h3>
              <button onClick={() => setIsAddOpen(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="w-6 h-6" />
              </button>
            </div>

            {formError && (
              <div className="p-4 bg-red-50 text-red-600 text-sm font-semibold rounded-2xl border border-red-200">
                {formError}
              </div>
            )}

            <form onSubmit={handleAddProduct} className="space-y-4 text-sm sm:text-base">
              <div>
                <label className="font-bold text-slate-700 block mb-1.5">Product Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Sony WH-1000XM5 Headphones"
                  className="w-full h-12 px-4 border border-slate-300 rounded-2xl focus:border-indigo-600 focus:outline-none bg-slate-50"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1.5">Description</label>
                <textarea
                  required
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Specifications, features..."
                  className="w-full p-4 border border-slate-300 rounded-2xl focus:border-indigo-600 focus:outline-none bg-slate-50 text-sm sm:text-base"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1.5">Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    placeholder="26990"
                    className="w-full h-12 px-4 border border-slate-300 rounded-2xl focus:border-indigo-600 focus:outline-none bg-slate-50"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1.5">Stock</label>
                  <input
                    type="number"
                    required
                    value={newStock}
                    onChange={(e) => setNewStock(e.target.value)}
                    placeholder="40"
                    className="w-full h-12 px-4 border border-slate-300 rounded-2xl focus:border-indigo-600 focus:outline-none bg-slate-50"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1.5">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full h-12 px-3 border border-slate-300 rounded-2xl focus:border-indigo-600 focus:outline-none font-semibold bg-slate-50 cursor-pointer text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1.5">Image URL</label>
                <input
                  type="url"
                  value={newImage}
                  onChange={(e) => setNewImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full h-12 px-4 border border-slate-300 rounded-2xl focus:border-indigo-600 focus:outline-none bg-slate-50"
                />
              </div>

              <div className="pt-3 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="flex-1 h-12 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl cursor-pointer transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 h-12 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-600/25 cursor-pointer transition"
                >
                  {submitting ? "Saving..." : "Add Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
