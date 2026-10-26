import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import { ShieldCheck, HelpCircle, Gift, Star, Award, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Pranav Electronics | Online Gadgets & Tech Store",
  description: "E-Commerce mini-project with product search, shopping cart, user authentication, and admin inventory management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#f1f3f6] text-[#212121] antialiased">
        <AuthProvider>
          <CartProvider>
            <Navbar />
            <CartDrawer />
            <main className="flex-1">{children}</main>
            <footer className="bg-[#0f172a] text-white border-t border-slate-800 mt-16 text-xs">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-slate-300">
                <div>
                  <div className="flex items-center gap-1.5 mb-2.5">
                    <div className="w-6 h-6 rounded bg-[#fbbf24] text-slate-900 flex items-center justify-center font-bold text-xs">
                      ⚡
                    </div>
                    <span className="font-bold text-white text-sm">PRANAV ELECTRONICS</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    A full-stack e-commerce mini project built using Next.js, React, Node.js, SQLite/Prisma ORM, and Stripe API.
                  </p>
                </div>
                <div>
                  <h4 className="text-slate-400 font-bold uppercase text-[11px] mb-2.5">CATEGORIES</h4>
                  <ul className="space-y-1.5 text-[11px]">
                    <li>Mobiles & Tablets</li>
                    <li>Laptops & Electronics</li>
                    <li>Headphones & Audio</li>
                    <li>Smartwatches</li>
                    <li>Appliances</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-slate-400 font-bold uppercase text-[11px] mb-2.5">KEY FEATURES</h4>
                  <ul className="space-y-1.5 text-[11px]">
                    <li>Search & Price Filters</li>
                    <li>Cart & Direct Checkout</li>
                    <li>JWT Authentication</li>
                    <li>Admin Inventory Management</li>
                    <li>Real-time Stock Tracking</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-slate-400 font-bold uppercase text-[11px] mb-2.5">STORE INFO</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Pranav Electronics Store, Tech Innovation Park, Bengaluru, Karnataka, India.
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-800 py-4 px-4 sm:px-6">
                <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
                  <div>© 2026 Pranav Electronics • Academic Mini-Project</div>
                  <div className="flex items-center gap-4 text-slate-400">
                    <span>Next.js 15</span>
                    <span>•</span>
                    <span>React 19</span>
                    <span>•</span>
                    <span>Tailwind CSS</span>
                    <span>•</span>
                    <span>Prisma ORM</span>
                  </div>
                </div>
              </div>
            </footer>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
