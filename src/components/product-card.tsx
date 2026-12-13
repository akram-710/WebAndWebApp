"use client";
import Link from "next/link";
import type { Product } from "@/lib/catalog";
import { formatPrice } from "@/lib/catalog";
import { useStore } from "@/components/store-context";
export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { en, addToCart } = useStore();
  return <article className="product-card" style={{ animationDelay: `${index * 70}ms` }}><Link href={`/product/${product.id}`} className="product-art" style={{ background: product.color }}><span className="product-badge">{en ? product.badgeEn || product.categoryEn : product.badge || product.category}</span><span className="product-art-orbit"/><span className="product-icon">{product.icon}</span><span className="product-art-label">NAWA / 0{index + 1}</span><span className="product-arrow">↗</span></Link><div className="product-meta"><span>{en ? product.categoryEn : product.category}</span><span>★ {product.rating} <small>({product.reviews})</small></span></div><div className="product-title-row"><Link href={`/product/${product.id}`}><h3>{en ? product.nameEn : product.name}</h3></Link><strong>{formatPrice(product.price, en)}</strong></div><p className="product-description">{en ? product.descriptionEn : product.description}</p><button className="add-button" onClick={() => addToCart(product)}><span>＋</span>{en ? "Add to cart" : "أضف إلى السلة"}</button></article>;
}
