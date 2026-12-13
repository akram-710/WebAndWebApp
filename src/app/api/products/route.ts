import { NextResponse } from "next/server";
import { products } from "@/lib/catalog";

// GET /api/products?q=&category=&sort= — replace this in-memory source with Prisma when a database is connected.
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const q = (params.get("q") || "").toLowerCase();
  const category = params.get("category");
  const sort = params.get("sort");
  const items = products.filter((product) => (!category || category === "all" || product.category === category || product.categoryEn === category) && (!q || `${product.name} ${product.nameEn} ${product.description} ${product.descriptionEn}`.toLowerCase().includes(q)));
  if (sort === "price-asc") items.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") items.sort((a, b) => b.price - a.price);
  return NextResponse.json({ items, total: items.length });
}
