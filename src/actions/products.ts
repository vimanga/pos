// src/actions/products.ts
"use server";

import { prisma } from "@/lib/prisma";
import { productQuerySchema } from "@/lib/validations";
import type { SafeProduct } from "@/types";

export async function getProducts(query?: unknown) {
  const parsed = productQuerySchema.safeParse(query ?? {});
  if (!parsed.success) {
    return { success: false, error: "Invalid query parameters", data: [] };
  }

  const { page, pageSize, search } = parsed.data;

  try {
    const where = search
      ? {
          OR: [
            { name: { contains: search } },
            { description: { contains: search } },
          ],
        }
      : {};

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip: (page - 1) * pageSize,
        take: pageSize,
        orderBy: { createdAt: "desc" },
      }),
      prisma.product.count({ where }),
    ]);

    // Serialise Decimal → string
    const serialised: SafeProduct[] = products.map((p) => ({
      ...p,
      price: p.price.toString(),
    }));

    return {
      success: true,
      data: serialised,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    };
  } catch {
    return { success: false, error: "Failed to fetch products", data: [] };
  }
}
