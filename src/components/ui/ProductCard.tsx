// src/components/ui/ProductCard.tsx
import { formatPrice } from "@/lib/utils";
import type { SafeProduct } from "@/types";

interface ProductCardProps {
  product: SafeProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group relative bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden flex flex-col">
      {/* Colour accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="p-5 flex flex-col flex-1">
        {/* Icon placeholder */}
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100 transition-colors">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
          </svg>
        </div>

        <h3 className="font-semibold text-slate-900 text-sm leading-snug line-clamp-2 mb-2">
          {product.name}
        </h3>

        <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 flex-1">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between pt-4 border-t border-slate-100">
          <span className="text-lg font-bold text-slate-900">
            {formatPrice(product.price)}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 rounded-full px-2.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            In stock
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Skeleton card ────────────────────────────────────────────────────────────

export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 animate-pulse">
      <div className="mb-4 h-10 w-10 rounded-xl bg-slate-200" />
      <div className="h-4 bg-slate-200 rounded w-3/4 mb-2" />
      <div className="h-3 bg-slate-200 rounded w-full mb-1" />
      <div className="h-3 bg-slate-200 rounded w-5/6 mb-1" />
      <div className="h-3 bg-slate-200 rounded w-4/6 mb-4" />
      <div className="border-t border-slate-100 pt-4 flex justify-between">
        <div className="h-5 bg-slate-200 rounded w-20" />
        <div className="h-5 bg-slate-200 rounded w-16" />
      </div>
    </div>
  );
}
