import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { ToastProvider } from "@/context/ToastContext";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import WishlistDrawer from "@/components/WishlistDrawer";

export const metadata: Metadata = {
  title: "Pranav Tech | Electronics & Audio",
  description:
    "Curated flagship smartphones, studio audio, laptops, and wearables with express delivery across India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-[#111111]">
        <ToastProvider>
          <AuthProvider>
            <WishlistProvider>
              <CartProvider>
                <Navbar />
                <CartDrawer />
                <WishlistDrawer />
                <main className="flex-1">{children}</main>
                <footer className="bg-[#111111] text-neutral-300 border-t border-neutral-800 mt-20 text-sm">
                  <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
                    <div className="space-y-3">
                      <span className="font-extrabold text-white text-lg tracking-tight block">
                        PRANAV TECH
                      </span>
                      <p className="text-sm text-neutral-400 leading-relaxed">
                        Authorized retailer for flagship smartphones, laptops, studio headphones, and smart wearables.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm mb-3">Shop</h4>
                      <ul className="space-y-2 text-sm text-neutral-400">
                        <li>Mobiles &amp; Tablets</li>
                        <li>Laptops &amp; Electronics</li>
                        <li>Headphones &amp; Audio</li>
                        <li>Smartwatches</li>
                        <li>Appliances &amp; Accessories</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm mb-3">Customer Service</h4>
                      <ul className="space-y-2 text-sm text-neutral-400">
                        <li>Express Delivery</li>
                        <li>7-Day Replacement</li>
                        <li>Official Brand Warranty</li>
                        <li>GST Billing</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm mb-3">Storefront</h4>
                      <p className="text-sm text-neutral-400 leading-relaxed">
                        Tech Innovation Park, Bengaluru, Karnataka 560103, India.
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-neutral-800 py-6 px-6 lg:px-12">
                    <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-neutral-500">
                      <div>© 2026 Pranav Tech. All rights reserved.</div>
                      <div>INR (₹) • India</div>
                    </div>
                  </div>
                </footer>
              </CartProvider>
            </WishlistProvider>
          </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
