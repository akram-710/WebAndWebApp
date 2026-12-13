import type { Product } from "@/lib/catalog";

const listeners = new Set<() => void>();
let lastCartText = "";
let lastCart: Product[] = [];
export function subscribeStore(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => { listeners.delete(listener); window.removeEventListener("storage", listener); };
}
function notify() { listeners.forEach((listener) => listener()); }
export function getLanguageSnapshot() { return localStorage.getItem("web3-language") === "en"; }
export function getThemeSnapshot() { return localStorage.getItem("web3-theme") === "dark"; }
export function getCartSnapshot(): Product[] {
  const text = localStorage.getItem("web3-cart") || "[]";
  if (text !== lastCartText) {
    lastCartText = text;
    try { lastCart = JSON.parse(text) as Product[]; } catch { lastCart = []; }
  }
  return lastCart;
}
export const getDefaultSnapshot = () => false;
export function setLanguage(value: boolean) { localStorage.setItem("web3-language", value ? "en" : "ar"); notify(); }
export function setTheme(value: boolean) { localStorage.setItem("web3-theme", value ? "dark" : "light"); notify(); }
export function setCart(value: Product[]) { const text = JSON.stringify(value); localStorage.setItem("web3-cart", text); lastCartText = text; lastCart = value; notify(); }
