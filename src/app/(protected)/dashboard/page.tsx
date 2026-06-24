// src/app/(protected)/dashboard/page.tsx
import type { Metadata } from "next";
import { auth } from "@/auth";
import { getProducts } from "@/actions/products";
import { ProductCard, ProductCardSkeleton } from "@/components/ui/ProductCard";
import { Badge, EmptyState } from "@/components/ui/Card";
import { logoutUser } from "@/actions/auth";
import { Button } from "@/components/ui/Button";
import { getInitials } from "@/lib/utils";
import { Suspense } from "react";

export const metadata: Metadata = { title: "Dashboard" };

async function ProductsGrid() {
  const result = await getProducts({ pageSize: 12 });

  if (!result.success) {
    return (
      <EmptyState
        title="Failed to load products"
        description={result.error ?? "An unexpected error occurred."}
        icon={
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
          </svg>
        }
      />
    );
  }

  if (!result.data || result.data.length === 0) {
    return (
      <EmptyState
        title="No products found"
        description="No products have been added yet. Run the seed script to populate the database."
        icon={
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
          </svg>
        }
      />
    );
  }

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Showing <span className="font-semibold text-slate-700">{result.data.length}</span> of{" "}
          <span className="font-semibold text-slate-700">{result.total}</span> products
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {result.data.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}

function ProductsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {Array.from({ length: 8 }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export default async function DashboardPage() {
  const session = await auth();
  const user = session!.user;

  const stats = [
    { label: "Account type", value: user.role === "ADMIN" ? "Administrator" : "Standard User" },
    { label: "Email", value: user.email },
    { label: "Member since", value: "Active" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* User header card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-xl font-bold shadow-md">
              {getInitials(user.firstName, user.lastName)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-slate-900">
                  Welcome back, {user.firstName}!
                </h1>
                {user.role === "ADMIN" && (
                  <Badge variant="purple">Admin</Badge>
                )}
              </div>
              <p className="text-sm text-slate-500 mt-0.5">
                {user.firstName} {user.lastName} · {user.email}
              </p>
            </div>
          </div>

          <form action={logoutUser}>
            <Button variant="secondary" size="sm" type="submit">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Sign out
            </Button>
          </form>
        </div>

        {/* Stats row */}
        <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">
                {stat.label}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800 truncate">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Products section */}
      <div>
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-900">Product Catalogue</h2>
          <p className="text-sm text-slate-500 mt-1">
            Browse all available products fetched server-side from MySQL.
          </p>
        </div>

        <Suspense fallback={<ProductsSkeleton />}>
          <ProductsGrid />
        </Suspense>
      </div>
    </div>
  );
}
