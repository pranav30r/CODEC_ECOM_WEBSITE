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
} from "lucide-react";

export default function AdminPage() {
  const { user, loading: authLoading } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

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
      <div className="max-w-7xl mx-auto px-4 py-8 animate-pulse space-y-4">
        <div className="h-6 w-48 bg-slate-200 rounded" />
        <div className="grid grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-20 bg-slate-200 rounded" />
          ))}
        </div>
      </div>
    );
  }

  if (user?.role !== "ADMIN") {
    return (
      <div className="max-w-md mx-auto text-center py-20 px-4 space-y-3">
        <div className="w-14 h-14 bg-blue-50 text-blue-700 rounded-full flex items-center justify-center mx-auto">
          <Store className="w-8 h-8" />
        </div>
        <h2 className="text-base font-bold text-slate-900">Admin Authentication Required</h2>
        <p className="text-xs text-slate-500">
          Sign in with administrator credentials (<code className="text-blue-700">admin@codec.com</code>) to manage store inventory.
        </p>
        <Link
          href="/login"
          className="inline-block px-5 py-2 bg-blue-700 text-white font-bold rounded text-xs shadow-xs"
        >
          Go to Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6">
      {/* Admin Header */}
      <div className="bg-white p-4 rounded-sm border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 text-blue-700 rounded">
            <Store className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900">Pranav Electronics • Store Operations & Inventory</h1>
            <p className="text-xs text-slate-500">Mini-project administration panel for managing catalog and customer orders</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAddOpen(true)}
            className="px-3.5 py-1.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded flex items-center gap-1.5 shadow-xs transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add New Product</span>
          </button>
          <button
            onClick={loadData}
            className="p-1.5 border border-slate-300 rounded text-slate-600 hover:bg-slate-50"
            title="Refresh"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-sm border border-slate-200 shadow-xs space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Total Revenue
          </span>
          <span className="text-xl font-extrabold text-slate-900">
            ₹{stats?.totalRevenue?.toLocaleString("en-IN") || "0"}
          </span>
          <p className="text-[10px] text-[#388e3c] font-semibold">Processed Sales</p>
        </div>

        <div className="bg-white p-4 rounded-sm border border-slate-200 shadow-xs space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Active Catalog Items
          </span>
          <span className="text-xl font-extrabold text-slate-900">{stats?.productCount || 0}</span>
          <p className="text-[10px] text-slate-500">{categories.length} Categories</p>
        </div>

        <div className="bg-white p-4 rounded-sm border border-slate-200 shadow-xs space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Total Customer Orders
          </span>
          <span className="text-xl font-extrabold text-slate-900">{stats?.orderCount || 0}</span>
          <p className="text-[10px] text-slate-500">All Time</p>
        </div>

        <div className="bg-white p-4 rounded-sm border border-slate-200 shadow-xs space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Low Stock Alert
          </span>
          <span className="text-xl font-extrabold text-amber-600">
            {stats?.lowStockProducts?.length || 0}
          </span>
          <p className="text-[10px] text-amber-600 font-semibold">&le; 15 units remaining</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200">
        <button
          onClick={() => setActiveTab("inventory")}
          className={`pb-2.5 px-3 text-xs font-bold border-b-2 transition ${
            activeTab === "inventory"
              ? "border-blue-700 text-blue-700"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Catalog Inventory ({products.length})
        </button>
        <button
          onClick={() => setActiveTab("orders")}
          className={`pb-2.5 px-3 text-xs font-bold border-b-2 transition ${
            activeTab === "orders"
              ? "border-blue-700 text-blue-700"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Order Fulfillment ({orders.length})
        </button>
      </div>

      {/* Table 1: Inventory */}
      {activeTab === "inventory" && (
        <div className="bg-white rounded-sm border border-slate-200 shadow-xs overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-4">Item</th>
                <th className="py-2.5 px-4">Category</th>
                <th className="py-2.5 px-4">Selling Price</th>
                <th className="py-2.5 px-4">Stock Units</th>
                <th className="py-2.5 px-4">Status</th>
                <th className="py-2.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((item) => {
                const isEditing = editingId === item.id;

                return (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-10 h-10 object-contain p-1 border border-slate-200 rounded"
                        />
                        <span className="font-bold text-slate-900 truncate max-w-xs block">
                          {item.title}
                        </span>
                      </div>
                    </td>

                    <td className="py-2.5 px-4 text-slate-600 font-medium">
                      {item.category?.name || "General"}
                    </td>

                    <td className="py-2.5 px-4">
                      {isEditing ? (
                        <input
                          type="number"
                          value={editPrice}
                          onChange={(e) => setEditPrice(e.target.value)}
                          className="w-24 px-2 py-0.5 border border-blue-700 rounded text-xs font-bold"
                        />
                      ) : (
                        <span className="font-extrabold text-slate-900">
                          ₹{item.price.toLocaleString("en-IN")}
                        </span>
                      )}
                    </td>

                    <td className="py-2.5 px-4">
                      {isEditing ? (
                        <input
                          type="number"
                          value={editStock}
                          onChange={(e) => setEditStock(e.target.value)}
                          className="w-20 px-2 py-0.5 border border-blue-700 rounded text-xs font-bold"
                        />
                      ) : (
                        <span className="font-bold text-slate-800">{item.stock}</span>
                      )}
                    </td>

                    <td className="py-2.5 px-4">
                      {item.stock <= 0 ? (
                        <span className="bg-red-50 text-red-600 text-[10px] font-bold px-1.5 py-0.5 rounded border border-red-200">
                          Out of Stock
                        </span>
                      ) : item.stock <= 15 ? (
                        <span className="bg-amber-50 text-amber-700 text-[10px] font-bold px-1.5 py-0.5 rounded border border-amber-200">
                          Low ({item.stock})
                        </span>
                      ) : (
                        <span className="bg-emerald-50 text-[#388e3c] text-[10px] font-bold px-1.5 py-0.5 rounded border border-emerald-200">
                          In Stock
                        </span>
                      )}
                    </td>

                    <td className="py-2.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {isEditing ? (
                          <>
                            <button
                              onClick={() => handleSaveEdit(item.id)}
                              className="p-1 text-[#388e3c] hover:bg-emerald-50 rounded"
                              title="Save"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="p-1 text-slate-400 hover:bg-slate-100 rounded"
                              title="Cancel"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => handleStartEdit(item)}
                              className="p-1 text-slate-500 hover:text-blue-700 hover:bg-blue-50 rounded"
                              title="Edit Price & Stock"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(item.id, item.title)}
                              className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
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
        <div className="bg-white rounded-sm border border-slate-200 shadow-xs overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-4">Order ID</th>
                <th className="py-2.5 px-4">Buyer</th>
                <th className="py-2.5 px-4">Delivery Address</th>
                <th className="py-2.5 px-4">Total Amount</th>
                <th className="py-2.5 px-4">Fulfillment Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((ord) => (
                <tr key={ord.id} className="hover:bg-slate-50">
                  <td className="py-2.5 px-4 font-mono font-bold text-slate-800">
                    OD{ord.id.slice(0, 10).toUpperCase()}
                  </td>
                  <td className="py-2.5 px-4">
                    <div className="font-bold text-slate-900">{ord.customerName}</div>
                    <div className="text-[10px] text-slate-400">{ord.customerEmail}</div>
                  </td>
                  <td className="py-2.5 px-4 max-w-xs truncate">{ord.shippingAddress}</td>
                  <td className="py-2.5 px-4 font-extrabold text-slate-900">
                    ₹{ord.totalAmount.toLocaleString("en-IN")}
                  </td>
                  <td className="py-2.5 px-4">
                    <select
                      value={ord.status}
                      onChange={(e) => handleOrderStatusUpdate(ord.id, e.target.value)}
                      className="px-2 py-0.5 border border-slate-300 rounded text-xs font-semibold focus:outline-none focus:border-blue-700"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded max-w-lg w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h3 className="text-sm font-bold text-slate-900">Add Product to Pranav Electronics</h3>
              <button onClick={() => setIsAddOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            {formError && (
              <div className="p-2.5 bg-red-50 text-red-600 text-xs font-semibold rounded border border-red-200">
                {formError}
              </div>
            )}

            <form onSubmit={handleAddProduct} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-600 block mb-1">Product Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Realme Buds Air 5 Pro"
                  className="w-full px-3 py-1.5 border border-slate-300 rounded focus:border-blue-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-600 block mb-1">Description</label>
                <textarea
                  required
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Specifications, features..."
                  className="w-full px-3 py-1.5 border border-slate-300 rounded focus:border-blue-700 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="font-bold text-slate-600 block mb-1">Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    placeholder="4999"
                    className="w-full px-3 py-1.5 border border-slate-300 rounded focus:border-blue-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-600 block mb-1">Stock</label>
                  <input
                    type="number"
                    required
                    value={newStock}
                    onChange={(e) => setNewStock(e.target.value)}
                    placeholder="50"
                    className="w-full px-3 py-1.5 border border-slate-300 rounded focus:border-blue-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-600 block mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-2 py-1.5 border border-slate-300 rounded focus:border-blue-700 focus:outline-none font-semibold"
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
                <label className="font-bold text-slate-600 block mb-1">Image URL</label>
                <input
                  type="url"
                  value={newImage}
                  onChange={(e) => setNewImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-1.5 border border-slate-300 rounded focus:border-blue-700 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded shadow-xs"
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
