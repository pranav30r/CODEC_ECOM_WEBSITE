"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useToast } from "@/context/ToastContext";

export interface WishlistItem {
  id: string;
  title: string;
  brand?: string;
  price: number;
  imageUrl: string;
  stock: number;
  rating: number;
}

interface WishlistContextType {
  items: WishlistItem[];
  toggleWishlist: (product: any) => void;
  isInWishlist: (productId: string) => boolean;
  removeFromWishlist: (productId: string) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    try {
      const saved = localStorage.getItem("pranav_wishlist");
      if (saved) setItems(JSON.parse(saved));
    } catch (e) {
      console.error(e);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem("pranav_wishlist", JSON.stringify(items));
      } catch (e) {
        console.error(e);
      }
    }
  }, [items, isLoaded]);

  const isInWishlist = (productId: string) => items.some((i) => i.id === productId);

  const toggleWishlist = (product: any) => {
    const exists = isInWishlist(product.id);
    if (exists) {
      setItems((prev) => prev.filter((i) => i.id !== product.id));
      showToast(`Removed ${product.title} from wishlist`, "info");
    } else {
      setItems((prev) => [
        ...prev,
        {
          id: product.id,
          title: product.title,
          brand: product.brand,
          price: product.price,
          imageUrl: product.imageUrl,
          stock: product.stock,
          rating: product.rating || 4.5,
        },
      ]);
      showToast(`Saved ${product.title} to wishlist`, "success");
    }
  };

  const removeFromWishlist = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.id !== productId));
  };

  return (
    <WishlistContext.Provider
      value={{
        items,
        toggleWishlist,
        isInWishlist,
        removeFromWishlist,
        isWishlistOpen,
        setIsWishlistOpen,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
