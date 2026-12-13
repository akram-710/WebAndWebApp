"use client";
import { createContext, useContext, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import type { Product } from "@/lib/catalog";
import { getCartSnapshot, getDefaultSnapshot, getLanguageSnapshot, getThemeSnapshot, setCart, setLanguage, setTheme, subscribeStore } from "@/lib/persisted-store";

type StoreContextValue = { en: boolean; toggleLanguage: () => void; dark: boolean; toggleTheme: () => void; cart: Product[]; addToCart: (product: Product) => void; removeFromCart: (id: string) => void; clearCart: () => void; cartOpen: boolean; setCartOpen: (open: boolean) => void };
const StoreContext = createContext<StoreContextValue | null>(null);
export function StoreProvider({ children }: { children: React.ReactNode }) {
  const en = useSyncExternalStore(subscribeStore, getLanguageSnapshot, getDefaultSnapshot);
  const dark = useSyncExternalStore(subscribeStore, getThemeSnapshot, getDefaultSnapshot);
  const cart = useSyncExternalStore(subscribeStore, getCartSnapshot, () => []);
  const [cartOpen, setCartOpen] = useState(false);
  const value = useMemo(() => ({ en, toggleLanguage: () => setLanguage(!en), dark, toggleTheme: () => setTheme(!dark), cart, addToCart: (p: Product) => setCart([...cart, p]), removeFromCart: (id: string) => { const i = cart.findIndex(p => p.id === id); if (i >= 0) setCart(cart.filter((_, n) => n !== i)); }, clearCart: () => setCart([]), cartOpen, setCartOpen }), [en, dark, cart, cartOpen]);
  useEffect(() => { document.documentElement.lang = en ? "en" : "ar"; document.documentElement.dir = en ? "ltr" : "rtl"; document.documentElement.dataset.theme = dark ? "dark" : "light"; }, [en, dark]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export function useStore() { const value = useContext(StoreContext); if (!value) throw new Error("useStore must be used inside StoreProvider"); return value; }
