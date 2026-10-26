import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import { ShieldCheck, HelpCircle, Gift, Star, Award, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Pranav Tech | Premium Electronics & Audio",
  description: "Next-gen e-commerce platform with real-time inventory, Omnipay multi-gateway checkout, and Admin Hub.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#f8fafc] text-[#0f172a] antialiased">
        <AuthProvider>
          <CartProvider>
            <Navbar />
            <CartDrawer />
            <main className="flex-1">{children}</main>
            <footer className="bg-[#0f172a] text-white border-t border-slate-800 mt-20 text-sm">
              <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-slate-300">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-emerald-400 text-white flex items-center justify-center font-bold text-sm">
                      ⚡
                    </div>
                    <span className="font-bold text-white text-base sm:text-lg">PRANAV TECH</span>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    A full-stack e-commerce mini project built using Next.js 15, React 19, TypeScript, Tailwind CSS, Prisma ORM, and Omnipay multi-gateway architecture.
                  </p>
                </div>
                <div>
                  <h4 className="text-slate-400 font-bold uppercase text-sm tracking-wider mb-3">CATEGORIES</h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li>Mobiles & Tablets</li>
                    <li>Laptops & Electronics</li>
                    <li>Headphones & Audio</li>
                    <li>Smartwatches</li>
                    <li>Appliances</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-slate-400 font-bold uppercase text-sm tracking-wider mb-3">KEY FEATURES</h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li>Omnipay Payment Gateway</li>
                    <li>Search & Price Filters</li>
                    <li>Cart & Direct Checkout</li>
                    <li>JWT Authentication</li>
                    <li>Admin Inventory Hub</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-slate-400 font-bold uppercase text-sm tracking-wider mb-3">STORE LOCATION</h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Pranav Tech Store, Tech Innovation Park, Bengaluru, Karnataka, India.
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-800 py-6 px-6 lg:px-12">
                <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
                  <div>© 2026 Pranav Tech • Academic Mini-Project</div>
                  <div className="flex items-center gap-5 text-slate-400">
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
